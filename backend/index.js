const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const http = require('http');
const { connectDB, getDbStatus } = require('./config/db');
const cookieParser = require('cookie-parser');
const { initChatWebSocket } = require('./services/Chat/webSocketChatServer');
const { securityHeaders } = require('./middleware/securityHeadersMiddleware');

dotenv.config();

connectDB();
const productRoutes = require('./routes/productRoute');
const authRoutes = require('./routes/authRoute');
const orderRoutes = require('./routes/orderRoute');
const cartRoutes = require('./routes/cartRoute');
const chatRoutes = require('./routes/chatRoute');

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

app.disable('x-powered-by');
app.use(securityHeaders);
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));
app.use('/uploads', express.static('uploads'));

app.get('/api/health', (req, res) => {
    const dbStatus = getDbStatus();
    const isHealthy = dbStatus.state === 'connected';

    return res.status(isHealthy ? 200 : 503).json({
        success: isHealthy,
        statusCode: isHealthy ? 200 : 503,
        message: isHealthy ? 'Server and database are available' : 'Server is running without database connectivity',
        data: {
            server: 'up',
            database: dbStatus.state,
            lastDatabaseError: dbStatus.lastError,
        },
        timestamp: new Date().toISOString(),
    });
});

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/chat', chatRoutes);

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

initChatWebSocket(server);

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
