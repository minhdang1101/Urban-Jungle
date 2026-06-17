const { askGemini } = require('../services/Gemini/geminiService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

const sendMessageToAI = async (req, res) => {
    try {
        const { message, history } = req.body;
        const reply = await askGemini({ message, history });

        return successResponse(res, 200, { reply }, 'AI replied successfully');
    } catch (error) {
        const statusCode = error.statusCode || error.response?.status || 500;
        const message = error.response?.data?.error?.message || error.message || 'AI service error';

        return errorResponse(res, statusCode, message);
    }
};

module.exports = {
    sendMessageToAI,
};
