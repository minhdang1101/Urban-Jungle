const buckets = new Map();

const createRateLimiter = ({
    windowMs,
    maxRequests,
    message = 'Too many requests, please try again later.',
}) => {
    return (req, res, next) => {
        const forwardedFor = req.headers['x-forwarded-for'];
        const ip = Array.isArray(forwardedFor)
            ? forwardedFor[0]
            : (forwardedFor || req.ip || req.socket.remoteAddress || 'unknown');
        const key = `${req.method}:${req.baseUrl}${req.path}:${ip}`;
        const now = Date.now();
        const record = buckets.get(key);

        if (!record || record.resetAt <= now) {
            buckets.set(key, {
                count: 1,
                resetAt: now + windowMs,
            });
            return next();
        }

        if (record.count >= maxRequests) {
            const retryAfterSeconds = Math.ceil((record.resetAt - now) / 1000);
            res.setHeader('Retry-After', retryAfterSeconds);
            return res.status(429).json({
                success: false,
                statusCode: 429,
                message,
                timestamp: new Date().toISOString(),
            });
        }

        record.count += 1;
        buckets.set(key, record);
        return next();
    };
};

module.exports = {
    createRateLimiter,
};
