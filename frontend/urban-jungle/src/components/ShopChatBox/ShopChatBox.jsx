import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Copy, MessageSquareText, Send, Store, UserRound, Wifi, WifiOff, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BASE_URL } from '../../utils/constant';

const getDefaultRoomId = (pathname, user) => {
  const productMatch = pathname.match(/\/shop\/product\/([^/]+)/);
  if (productMatch?.[1]) {
    return `product-${productMatch[1]}`;
  }

  if (user?._id) {
    return `customer-${user._id}`;
  }

  return 'shop-general';
};

const getWebSocketBaseUrl = () => {
  if (import.meta.env.VITE_WS_BASE_URL) {
    return import.meta.env.VITE_WS_BASE_URL;
  }

  return BASE_URL.replace(/^http/, 'ws');
};

const ShopChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [role, setRole] = useState(() => localStorage.getItem('shopChatRole') || 'buyer');
  const [roomId, setRoomId] = useState('');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef(null);
  const messagesEndRef = useRef(null);
  const location = useLocation();
  const { user } = useAuth();

  const defaultRoomId = useMemo(
    () => getDefaultRoomId(location.pathname, user),
    [location.pathname, user],
  );

  useEffect(() => {
    setRoomId((prev) => prev || defaultRoomId);
  }, [defaultRoomId]);

  useEffect(() => {
    localStorage.setItem('shopChatRole', role);
  }, [role]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!isOpen || !roomId.trim()) {
      return undefined;
    }

    const visitorId = sessionStorage.getItem('shopChatVisitorId') || `guest-${Date.now()}`;
    sessionStorage.setItem('shopChatVisitorId', visitorId);

    const params = new URLSearchParams({
      roomId: roomId.trim(),
      role,
      userId: user?._id || visitorId,
      name: user?.full_name || (role === 'seller' ? 'Seller' : 'Buyer'),
    });

    const ws = new WebSocket(`${getWebSocketBaseUrl()}/ws/chat?${params.toString()}`);
    wsRef.current = ws;

    ws.onopen = () => {
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'message' || data.type === 'system' || data.type === 'error') {
          setMessages((prev) => [...prev, data]);
        }
      } catch (error) {
        setMessages((prev) => [
          ...prev,
          { type: 'error', text: 'Could not read a message from the server.', createdAt: new Date().toISOString() },
        ]);
      }
    };

    ws.onclose = () => {
      setIsConnected(false);
    };

    ws.onerror = () => {
      setIsConnected(false);
    };

    return () => {
      ws.close();
    };
  }, [isOpen, roomId, role, user]);

  const handleSend = () => {
    const text = input.trim();
    const socket = wsRef.current;

    if (!text) {
      return;
    }

    if (!socket || socket.readyState !== WebSocket.OPEN) {
      setMessages((prev) => [
        ...prev,
        { type: 'error', text: 'Shop chat is not connected yet. Reopen the panel and try again.', createdAt: new Date().toISOString() },
      ]);
      return;
    }

    socket.send(JSON.stringify({ type: 'message', text }));
    setInput('');
  };

  const currentUserId = user?._id || sessionStorage.getItem('shopChatVisitorId');

  return (
    <div className="fixed bottom-6 left-4 z-50 font-sans sm:left-6">
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-full bg-dark p-4 text-white shadow-lg transition-all hover:bg-gray-800"
          aria-label="Open shop chat"
        >
          <MessageSquareText size={28} />
        </button>
      )}

      {isOpen && (
        <div className="flex h-[520px] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-dark p-4 text-white">
            <div className="flex min-w-0 items-center gap-2">
              <div className="rounded-full bg-white/15 p-1.5">
                {role === 'seller' ? <Store size={18} /> : <UserRound size={18} />}
              </div>
              <div className="min-w-0">
                <p className="font-bold leading-tight">Chat shop</p>
                <div className="flex items-center gap-1 text-xs text-white/70">
                  {isConnected ? <Wifi size={12} /> : <WifiOff size={12} />}
                  <span>{isConnected ? 'Connected' : 'Offline'}</span>
                </div>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} className="hover:text-gray-200" aria-label="Close shop chat">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-3 border-b border-gray-100 bg-gray-50 p-3">
            <div className="grid grid-cols-[112px_1fr] gap-2">
              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="h-10 rounded-md border border-gray-200 bg-white px-2 text-sm focus:outline-none focus:ring-1 focus:ring-secondary"
              >
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
              </select>
              <input
                value={roomId}
                onChange={(event) => setRoomId(event.target.value)}
                placeholder="Chat room id"
                className="min-w-0 rounded-md border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-secondary"
              />
            </div>

            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(roomId.trim())}
              className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 ring-1 ring-gray-200 transition hover:bg-gray-50"
            >
              <Copy size={13} />
              Copy room id
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">
            {messages.length === 0 && (
              <div className="px-6 py-8 text-center text-sm text-gray-500">
                Use the same room id on both sides to chat in real time.
              </div>
            )}

            {messages.map((message, index) => {
              const isMine = message.sender?.userId === currentUserId;
              const isSystem = message.type === 'system' || message.type === 'error';

              if (isSystem) {
                return (
                  <div key={`${message.id || message.createdAt}-${index}`} className="text-center text-xs text-gray-500">
                    {message.text}
                  </div>
                );
              }

              return (
                <div key={`${message.id}-${index}`} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[82%] rounded-2xl px-3 py-2 text-sm shadow-sm ${
                    isMine
                      ? 'rounded-br-none bg-dark text-white'
                      : 'rounded-bl-none border border-gray-200 bg-white text-gray-700'
                  }`}>
                    <div className={`mb-1 text-[11px] ${isMine ? 'text-white/70' : 'text-gray-400'}`}>
                      {message.sender?.name || 'Guest'} · {message.sender?.role === 'seller' ? 'Seller' : 'Buyer'}
                    </div>
                    <div className="whitespace-pre-wrap break-words">{message.text}</div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-gray-100 bg-white p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleSend()}
                placeholder="Type a message..."
                className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-secondary"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!input.trim()}
                className="rounded-full bg-dark p-2 text-white hover:bg-gray-800 disabled:opacity-50"
                aria-label="Send shop message"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopChatBox;
