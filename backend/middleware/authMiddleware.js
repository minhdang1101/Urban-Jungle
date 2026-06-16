const jwt = require("jsonwebtoken");
const { errorResponse } = require("../utils/responseHandler");

const verifyToken = (req, res, next) => {
    const token = req.cookies.accessToken || req.headers.authorization?.split(" ")[1];
    if (!token) {
        return errorResponse(res, 401, "Unauthorized");
    }
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        console.log("Token verification failed:", error.message);
        return errorResponse(res, 401, "Unauthorized: " + error.message);
    }
};

module.exports = { verifyToken };