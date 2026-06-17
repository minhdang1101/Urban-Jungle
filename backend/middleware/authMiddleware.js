const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/responseHandler');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
    const token = req.cookies.accessToken || bearerToken;

    if (!token) {
        return errorResponse(res, 401, 'Unauthorized');
    }

    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        return next();
    } catch (error) {
        console.log('Token verification failed:', error.message);
        return errorResponse(res, 401, 'Unauthorized');
    }
};

module.exports = { verifyToken };
