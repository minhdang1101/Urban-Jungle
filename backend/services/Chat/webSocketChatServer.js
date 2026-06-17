const crypto = require('crypto');

const rooms = new Map();

const createMessageId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const sendFrame = (socket, payload) => {
    if (socket.destroyed) {
        return;
    }

    const data = Buffer.from(JSON.stringify(payload));
    let header;

    if (data.length < 126) {
        header = Buffer.alloc(2);
        header[1] = data.length;
    } else if (data.length < 65536) {
        header = Buffer.alloc(4);
        header[1] = 126;
        header.writeUInt16BE(data.length, 2);
    } else {
        header = Buffer.alloc(10);
        header[1] = 127;
        header.writeBigUInt64BE(BigInt(data.length), 2);
    }

    header[0] = 0x81;
    socket.write(Buffer.concat([header, data]));
};

const sendPong = (socket, payload) => {
    const data = payload || Buffer.alloc(0);
    const header = Buffer.from([0x8A, data.length]);
    socket.write(Buffer.concat([header, data]));
};

const broadcastToRoom = (roomId, payload) => {
    const room = rooms.get(roomId);
    if (!room) {
        return;
    }

    for (const client of room) {
        sendFrame(client.socket, payload);
    }
};

const removeClient = (client) => {
    if (client.closed) {
        return;
    }

    client.closed = true;

    const room = rooms.get(client.roomId);
    if (!room) {
        return;
    }

    room.delete(client);
    if (room.size === 0) {
        rooms.delete(client.roomId);
        return;
    }

    broadcastToRoom(client.roomId, {
        type: 'system',
        text: `${client.name} đã rời cuộc trò chuyện.`,
        createdAt: new Date().toISOString(),
    });
};

const parseFrames = (socket, chunk, onText) => {
    socket.wsBuffer = socket.wsBuffer ? Buffer.concat([socket.wsBuffer, chunk]) : chunk;

    while (socket.wsBuffer.length >= 2) {
        const firstByte = socket.wsBuffer[0];
        const secondByte = socket.wsBuffer[1];
        const opcode = firstByte & 0x0f;
        const isMasked = (secondByte & 0x80) === 0x80;
        let payloadLength = secondByte & 0x7f;
        let offset = 2;

        if (payloadLength === 126) {
            if (socket.wsBuffer.length < offset + 2) return;
            payloadLength = socket.wsBuffer.readUInt16BE(offset);
            offset += 2;
        } else if (payloadLength === 127) {
            if (socket.wsBuffer.length < offset + 8) return;
            payloadLength = Number(socket.wsBuffer.readBigUInt64BE(offset));
            offset += 8;
        }

        const maskOffset = isMasked ? 4 : 0;
        const frameLength = offset + maskOffset + payloadLength;
        if (socket.wsBuffer.length < frameLength) {
            return;
        }

        let mask;
        if (isMasked) {
            mask = socket.wsBuffer.subarray(offset, offset + 4);
            offset += 4;
        }

        const payload = Buffer.from(socket.wsBuffer.subarray(offset, offset + payloadLength));
        socket.wsBuffer = socket.wsBuffer.subarray(frameLength);

        if (isMasked) {
            for (let index = 0; index < payload.length; index += 1) {
                payload[index] = payload[index] ^ mask[index % 4];
            }
        }

        if (opcode === 0x8) {
            socket.end();
            return;
        }

        if (opcode === 0x9) {
            sendPong(socket, payload);
            continue;
        }

        if (opcode === 0x1) {
            onText(payload.toString('utf8'));
        }
    }
};

const createClientFromRequest = (req, socket) => {
    const url = new URL(req.url, 'http://localhost');
    const roomId = (url.searchParams.get('roomId') || 'shop-general').trim().slice(0, 80);
    const roleParam = (url.searchParams.get('role') || 'buyer').toLowerCase();
    const role = roleParam === 'seller' ? 'seller' : 'buyer';
    const fallbackName = role === 'seller' ? 'Người bán' : 'Người mua';

    return {
        socket,
        roomId,
        role,
        userId: (url.searchParams.get('userId') || createMessageId()).slice(0, 80),
        name: (url.searchParams.get('name') || fallbackName).trim().slice(0, 80),
    };
};

const handleClientMessage = (client, rawMessage) => {
    let event;

    try {
        event = JSON.parse(rawMessage);
    } catch (error) {
        sendFrame(client.socket, {
            type: 'error',
            text: 'Tin nhắn không hợp lệ.',
            createdAt: new Date().toISOString(),
        });
        return;
    }

    if (event.type === 'typing') {
        broadcastToRoom(client.roomId, {
            type: 'typing',
            sender: {
                userId: client.userId,
                name: client.name,
                role: client.role,
            },
            isTyping: Boolean(event.isTyping),
            createdAt: new Date().toISOString(),
        });
        return;
    }

    const text = typeof event.text === 'string' ? event.text.trim().slice(0, 2000) : '';
    if (!text) {
        return;
    }

    broadcastToRoom(client.roomId, {
        type: 'message',
        id: createMessageId(),
        roomId: client.roomId,
        text,
        sender: {
            userId: client.userId,
            name: client.name,
            role: client.role,
        },
        createdAt: new Date().toISOString(),
    });
};

const initChatWebSocket = (server, options = {}) => {
    const path = options.path || '/ws/chat';

    server.on('upgrade', (req, socket) => {
        const url = new URL(req.url, 'http://localhost');
        if (url.pathname !== path) {
            socket.destroy();
            return;
        }

        const key = req.headers['sec-websocket-key'];
        if (!key) {
            socket.destroy();
            return;
        }

        const acceptKey = crypto
            .createHash('sha1')
            .update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)
            .digest('base64');

        socket.write([
            'HTTP/1.1 101 Switching Protocols',
            'Upgrade: websocket',
            'Connection: Upgrade',
            `Sec-WebSocket-Accept: ${acceptKey}`,
            '',
            '',
        ].join('\r\n'));

        const client = createClientFromRequest(req, socket);
        if (!rooms.has(client.roomId)) {
            rooms.set(client.roomId, new Set());
        }

        rooms.get(client.roomId).add(client);

        sendFrame(socket, {
            type: 'system',
            roomId: client.roomId,
            text: `Đã kết nối phòng ${client.roomId}.`,
            createdAt: new Date().toISOString(),
        });

        broadcastToRoom(client.roomId, {
            type: 'system',
            text: `${client.name} đã tham gia cuộc trò chuyện.`,
            createdAt: new Date().toISOString(),
        });

        socket.on('data', (chunk) => {
            parseFrames(socket, chunk, (text) => handleClientMessage(client, text));
        });

        socket.on('close', () => removeClient(client));
        socket.on('error', () => removeClient(client));
    });
};

module.exports = {
    initChatWebSocket,
};
