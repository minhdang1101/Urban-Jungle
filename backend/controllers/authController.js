const authService = require('../services/Auth/authService');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const { setAuthCookies } = require('../utils/cookieHelper');
const User = require('../models/User');

const googleLogin = async (req, res) => {
    try {
        const { googleAccessToken } = req.body;
        console.log(googleAccessToken);
        if (!googleAccessToken) {
            return errorResponse(res, 400, "Thiếu Google Token!");
        }
        const { user, accessToken, refreshToken } = await authService.loginWithGoogle(googleAccessToken);
        setAuthCookies(res, accessToken, refreshToken);

        return successResponse(res, 200, { user, accessToken }, "Đăng nhập Google thành công!");
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const facebookLogin = async (req, res) => {
    try {
        const { accessToken, userID } = req.body;
        const { user, accessToken: newAT, refreshToken } = await authService.loginWithFacebook(accessToken, userID);
        setAuthCookies(res, newAT, refreshToken);

        return successResponse(res, 200, { user, accessToken: newAT }, "Đăng nhập Facebook thành công!");
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return errorResponse(res, 400, 'Vui lòng nhập email và mật khẩu');
        }
        const { accessToken, refreshToken, user } = await authService.login({ email, password });

        setAuthCookies(res, accessToken, refreshToken);

        return successResponse(res, 200, { accessToken, refreshToken, user }, 'Login successful');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};
const refresh = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        const { accessToken } = await authService.refreshToken(refreshToken);

        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 1 * 60 * 60 * 1000
        });

        return successResponse(res, 200, { accessToken }, 'Access token refreshed');
    } catch (error) {
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');
        return errorResponse(res, 403, error.message);
    }
};


const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        await authService.logout(refreshToken);

        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');

        return successResponse(res, 200, null, 'Logout successful');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const register = async (req, res) => {
    try {
        const { full_name, email, password, phone, address } = req.body;
        const newUser = await authService.register({ full_name, email, password, phone, address });
        return successResponse(res, 201, newUser, 'User registered successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
}

const getMe = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select('-password');
        if (!user) {
            return errorResponse(res, 404, 'User not found');
        }
        return successResponse(res, 200, user, 'User retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
}

const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { full_name, email, phone, address, city, country, bio } = req.body;
        let updateData = { full_name, email, phone, address, city, country, bio };

        if (req.file) {
            // Construct full URL for the avatar
            // Assuming the server is running on the same host, adjust if using a different domain/port
            const baseUrl = `${req.protocol}://${req.get('host')}`;
            updateData.avatar = `${baseUrl}/uploads/${req.file.filename}`;
        }

        const user = await User.findByIdAndUpdate(userId, updateData, { new: true });
        return successResponse(res, 200, user, 'User updated successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
}

const addAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const addressData = req.body;
        const user = await authService.addAddress(userId, addressData);
        return successResponse(res, 200, user, 'Address added successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
}

const updateAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const addressData = req.body;
        const user = await authService.updateAddress(userId, addressData);
        return successResponse(res, 200, user, 'Address updated successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
}

const deleteAddress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { id } = req.body;
        const user = await authService.deleteAddress(userId, id);
        return successResponse(res, 200, user, 'Address deleted successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
}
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
    deleteAddress
};
