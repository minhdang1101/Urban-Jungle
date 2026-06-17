const successResponse = (res, statusCode, data, message = 'Success') => {
    return res.status(statusCode).json({
        success: true,
        statusCode,
        message,
        data,
        timestamp: new Date().toISOString(),
    });
};

const errorResponse = (res, statusCode, message = 'Failed') => {
    const normalizedStatusCode = Number.isInteger(statusCode) ? statusCode : 500;
    const normalizedMessage = Number.isInteger(statusCode) ? message : statusCode || 'Failed';

    return res.status(normalizedStatusCode).json({
        success: false,
        statusCode: normalizedStatusCode,
        message: normalizedMessage,
        timestamp: new Date().toISOString(),
    });
};

module.exports = {
    successResponse,
    errorResponse,
};
