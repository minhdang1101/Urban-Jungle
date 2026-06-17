const { errorResponse } = require('../utils/responseHandler');

const ensureSameUser = (req, res, next) => {
    const requestedUserId = req.params.userId;

    if (!requestedUserId) {
        return errorResponse(res, 400, 'User id is required');
    }

    if (requestedUserId !== req.user.id) {
        return errorResponse(res, 403, 'Forbidden');
    }

    return next();
};

module.exports = {
    ensureSameUser,
};
