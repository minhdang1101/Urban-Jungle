
const successResponse = (res, statusCode, data, message = 'Success') => {
    return res.status(statusCode).json({
        success: true,
        statusCode: statusCode,
        message: message,
        data: data,
        timestamp: new Date().toISOString()
    });
};

const errorResponse = (res, statusCode, message="Failed") => {
    return res.status(statusCode).json({
        success: false,
        statusCode: statusCode,
        message: message,
        timestamp: new Date().toISOString()
    });
};

module.exports = {
    successResponse,
    errorResponse
};