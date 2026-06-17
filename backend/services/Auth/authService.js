const jwt = require('jsonwebtoken');
const axios = require('axios');
const crypto = require('crypto');
const User = require('../../models/User');
const RefreshToken = require('../../models/RefreshTken');

const hashToken = (token) => {
    return crypto.createHash('sha256').update(token).digest('hex');
};

const createHttpError = (statusCode, message) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const generateTokens = (payload) => {
    if (!process.env.ACCESS_TOKEN_SECRET || !process.env.REFRESH_TOKEN_SECRET) {
        throw createHttpError(500, 'Token secrets are not configured');
    }

    const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '15d' });
    return { accessToken, refreshToken };
};

const persistRefreshToken = async (userId, refreshToken) => {
    const tokenHash = hashToken(refreshToken);

    await RefreshToken.create({
        userId,
        tokenHash,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
};

const login = async (user) => {
    const userExisting = await User.findOne({ email: user.email });
    if (!userExisting) {
        throw createHttpError(401, 'Invalid email or password');
    }

    if (userExisting.provider === 'local') {
        const isMatch = await userExisting.comparePassword(user.password);
        if (!isMatch) {
            throw createHttpError(401, 'Invalid email or password');
        }
    }

    const { accessToken, refreshToken } = generateTokens({ id: userExisting._id.toString(), email: userExisting.email });
    await persistRefreshToken(userExisting._id, refreshToken);

    return { accessToken, refreshToken, user: userExisting };
};

const loginWithGoogle = async (googleAccessToken) => {
    const googleRes = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${googleAccessToken}` },
    });
    const { email, name, picture } = googleRes.data;

    let user = await User.findOne({ email });
    if (!user) {
        user = await User.create({
            full_name: name,
            email,
            avatar: picture,
            provider: 'google',
        });
    }

    return login({ email: user.email });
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
            provider: 'facebook',
        });
    }

    return login({ email: user.email });
};

const refreshToken = async (incomingRefreshToken) => {
    if (!incomingRefreshToken) {
        throw createHttpError(401, 'Refresh token is required');
    }

    let payload;
    try {
        payload = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);
    } catch (error) {
        throw createHttpError(403, 'Invalid refresh token');
    }

    const tokenHash = hashToken(incomingRefreshToken);
    const existingToken = await RefreshToken.findOne({ userId: payload.id, tokenHash });
    if (!existingToken) {
        throw createHttpError(403, 'Refresh token not found or already used');
    }

    const accessToken = jwt.sign(
        { id: payload.id, email: payload.email },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: '1h' }
    );

    return { accessToken };
};

const logout = async (incomingRefreshToken) => {
    if (incomingRefreshToken) {
        const tokenHash = hashToken(incomingRefreshToken);
        await RefreshToken.deleteOne({ tokenHash });
    }
};

const register = async ({ full_name, email, password, phone, address }) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw createHttpError(409, 'Email is already registered');
    }

    const newUser = new User({
        full_name,
        email,
        password,
        phone,
        address,
    });
    await newUser.save();

    const { accessToken, refreshToken } = generateTokens({ id: newUser._id.toString(), email: newUser.email });
    await persistRefreshToken(newUser._id, refreshToken);

    return { user: newUser, accessToken, refreshToken };
};

const addAddress = async (userId, addressData) => {
    const user = await User.findById(userId);
    if (!user) throw createHttpError(404, 'User not found');

    if (addressData.isDefault) {
        user.addresses.forEach((addr) => {
            addr.isDefault = false;
        });
    }

    user.addresses.push(addressData);
    await user.save();
    return user;
};

const updateAddress = async (userId, addressData) => {
    const user = await User.findById(userId);
    if (!user) throw createHttpError(404, 'User not found');

    if (addressData.isDefault) {
        user.addresses.forEach((addr) => {
            addr.isDefault = false;
        });
    }

    const index = user.addresses.findIndex((addr) => addr.id === addressData.id);
    if (index === -1) {
        throw createHttpError(404, 'Address not found');
    }

    user.addresses[index] = { ...user.addresses[index]._doc, ...addressData };
    await user.save();
    return user;
};

const deleteAddress = async (userId, addressId) => {
    const user = await User.findById(userId);
    if (!user) throw createHttpError(404, 'User not found');

    user.addresses = user.addresses.filter((addr) => addr.id !== addressId);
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
    deleteAddress,
};
