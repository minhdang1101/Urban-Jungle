const jwt = require('jsonwebtoken');
const axios = require('axios');
const User = require('../../models/User');
const cookieParser = require('cookie-parser');
const { successResponse, errorResponse } = require('../../utils/responseHandler');
const RefreshToken = require('../../models/RefreshTken');
const crypto = require('crypto');

const hashToken = (token) => {
    return crypto.createHash('sha256').update(token).digest('hex');
};

const generateTokens = (payload) => {
    const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '15d' });
    return { accessToken, refreshToken };
}

const login = async (user) => {
    const userExisting = await User.findOne({ email: user.email });
    if (!userExisting) {
        throw new Error('Invalid email or password');
    }
    if (userExisting.provider === 'local') {
        const isMatch = await userExisting.comparePassword(user.password);
        if (!isMatch) {
            throw new Error('Invalid email or password');
        }
    }
    const { accessToken, refreshToken } = generateTokens({ id: userExisting._id, email: userExisting.email });

    const hashRT = hashToken(refreshToken);
    await RefreshToken.create({
        userId: userExisting._id,
        tokenHash: hashRT,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    return { accessToken, refreshToken, user: userExisting };
};

const loginWithGoogle = async (googleAccessToken) => {
    const googleRes = await axios.get("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { "Authorization": `Bearer ${googleAccessToken}` }
    });
    const { email, name, picture } = googleRes.data;

    let user = await User.findOne({ email });
    if (!user) {
        user = await User.create({
            full_name: name,
            email,
            avatar: picture,
            username: name,
            provider: 'google'
        });
    }
    return await login(user);
};

const loginWithFacebook = async (fbAccessToken, userID) => {
    const url = `https://graph.facebook.com/v19.0/${userID}?fields=id,name,email,picture&access_token=${fbAccessToken}`;
    const { data } = await axios.get(url);
    const { email, name, picture, id } = data;

    let user = null;
    if (email) {
        user = await User.findOne({ email });
    }
    if (!user) {
        user = await User.findOne({ facebook_id: id });
    }

    if (user) {
        if (!user.facebook_id) {
            user.facebook_id = id;
            if (!user.avatar) user.avatar = picture?.data?.url;
            await user.save();
        }
    } else {
        const fallbackEmail = email || `${id}@facebook.com`;
        user = await User.create({
            full_name: name,
            email: fallbackEmail,
            facebook_id: id,
            avatar: picture?.data?.url || '',
            provider: 'facebook'
        });
    }

    return await login(user);
};

const refreshToken = async (incomingRefreshToken) => {
    if (!incomingRefreshToken) {
        return errorResponse(res, 401, 'Refresh Token is required');
    }

    let payload;
    try {
        payload = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);
    } catch (error) {
        return errorResponse(res, 403, 'Invalid Refresh Token');
    }

    const incomingRefreshTokenHash = hashToken(incomingRefreshToken);
    const existingToken = await RefreshToken.findOne({ userId: payload.id, tokenHash: incomingRefreshTokenHash });
    if (!existingToken) {
        return errorResponse(res, 403, 'Refresh Token not found or already used');
    }

    const newAccessToken = jwt.sign({ id: payload.id, email: payload.email }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
    return { accessToken: newAccessToken };
};

const logout = async (incomingRefreshToken) => {
    if (incomingRefreshToken) {
        const incomingRefreshTokenHash = hashToken(incomingRefreshToken);
        await RefreshToken.deleteOne({ tokenHash: incomingRefreshTokenHash });
    }
    return;
};

const register = async ({ full_name, email, password, phone, address }) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new Error('Email is already registered');
    }

    const newUser = new User({
        full_name,
        email,
        password,
        phone,
        address
    });
    await newUser.save();
    const tokens = await this.login(newUser);
    return { newUser, ...tokens };
};
const addAddress = async (userId, addressData) => {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');

    if (addressData.isDefault) {
        user.addresses.forEach(addr => addr.isDefault = false);
    }

    user.addresses.push(addressData);
    await user.save();
    return user;
};

const updateAddress = async (userId, addressData) => {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');

    if (addressData.isDefault) {
        user.addresses.forEach(addr => addr.isDefault = false);
    }

    const index = user.addresses.findIndex(addr => addr.id === addressData.id);
    if (index !== -1) {
        user.addresses[index] = { ...user.addresses[index]._doc, ...addressData };
    } else {
        throw new Error('Address not found');
    }

    await user.save();
    return user;
};

const deleteAddress = async (userId, addressId) => {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');

    user.addresses = user.addresses.filter(addr => addr.id !== addressId);
    await user.save();
    return user;
};

module.exports = {
    loginWithGoogle,
    loginWithFacebook,
    login,
    refreshToken,
    register,
    logout,
    addAddress,
    updateAddress,
    deleteAddress
};