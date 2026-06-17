const { getAccessTokenCookieOptions, getRefreshTokenCookieOptions } = require('./cookieOptions');

const setAuthCookies = (res, accessToken, refreshToken) => {
    res.cookie('accessToken', accessToken, getAccessTokenCookieOptions());
    res.cookie('refreshToken', refreshToken, getRefreshTokenCookieOptions());
};

module.exports = { setAuthCookies };
