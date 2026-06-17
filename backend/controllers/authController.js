const authService = require('../services/Auth/authService');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const { setAuthCookies } = require('../utils/cookieHelper');
const { getAccessTokenCookieOptions, getRefreshTokenCookieOptions } = require('../utils/cookieOptions');
const User = require('../models/User');

const googleLogin = async (req, res) => {
    try {
        const { googleAccessToken } = req.body;
        if (!googleAccessToken) {
            return errorResponse(res, 400, 'Missing Google token');
        }

        const { user, accessToken, refreshToken } = await authService.loginWithGoogle(googleAccessToken);
        setAuthCookies(res, accessToken, refreshToken);

        return successResponse(res, 200, { user, accessToken }, 'Google login successful');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const facebookLogin = async (req, res) => {
    try {
        const { accessToken, userID } = req.body;
        if (!accessToken || !userID) {
            return errorResponse(res, 400, 'Missing Facebook credentials');
        }

        const { user, accessToken: nextAccessToken, refreshToken } = await authService.loginWithFacebook(accessToken, userID);
        setAuthCookies(res, nextAccessToken, refreshToken);

        return successResponse(res, 200, { user, accessToken: nextAccessToken }, 'Facebook login successful');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return errorResponse(res, 400, 'Email and password are required');
        }

        const { accessToken, refreshToken, user } = await authService.login({ email, password });
        setAuthCookies(res, accessToken, refreshToken);

        return successResponse(res, 200, { accessToken, refreshToken, user }, 'Login successful');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const refresh = async (req, res) => {
    try {
        const incomingRefreshToken = req.cookies.refreshToken;
        const { accessToken } = await authService.refreshToken(incomingRefreshToken);

        res.cookie('accessToken', accessToken, getAccessTokenCookieOptions());
        return successResponse(res, 200, { accessToken }, 'Access token refreshed');
    } catch (error) {
        res.clearCookie('accessToken', getAccessTokenCookieOptions());
        res.clearCookie('refreshToken', getRefreshTokenCookieOptions());
        return errorResponse(res, error.statusCode || 403, error.message);
    }
};

const logout = async (req, res) => {
    try {
        const incomingRefreshToken = req.cookies.refreshToken;
        await authService.logout(incomingRefreshToken);

        res.clearCookie('accessToken', getAccessTokenCookieOptions());
        res.clearCookie('refreshToken', getRefreshTokenCookieOptions());

        return successResponse(res, 200, null, 'Logout successful');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const register = async (req, res) => {
    try {
        const { full_name, email, password, phone, address } = req.body;
        const result = await authService.register({ full_name, email, password, phone, address });

        setAuthCookies(res, result.accessToken, result.refreshToken);
        return successResponse(res, 201, result, 'User registered successfully');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return errorResponse(res, 404, 'User not found');
        }

        return successResponse(res, 200, user, 'User retrieved successfully');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { full_name, email, phone, address, city, country, bio } = req.body;
        const updateData = { full_name, email, phone, address, city, country, bio };

        if (req.file) {
            const baseUrl = `${req.protocol}://${req.get('host')}`;
            updateData.avatar = `${baseUrl}/uploads/${req.file.filename}`;
        }

        const user = await User.findByIdAndUpdate(userId, updateData, { new: true }).select('-password');
        return successResponse(res, 200, user, 'User updated successfully');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const addAddress = async (req, res) => {
    try {
        const user = await authService.addAddress(req.user.id, req.body);
        return successResponse(res, 200, user, 'Address added successfully');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const updateAddress = async (req, res) => {
    try {
        const user = await authService.updateAddress(req.user.id, req.body);
        return successResponse(res, 200, user, 'Address updated successfully');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

const deleteAddress = async (req, res) => {
    try {
        const user = await authService.deleteAddress(req.user.id, req.body.id);
        return successResponse(res, 200, user, 'Address deleted successfully');
    } catch (error) {
        return errorResponse(res, error.statusCode || 500, error.message);
    }
};

module.exports = {
    getMe,
    register,
    googleLogin,
    facebookLogin,
    login,
    refresh,
    logout,
    updateProfile,
    addAddress,
    updateAddress,
    deleteAddress,
};
