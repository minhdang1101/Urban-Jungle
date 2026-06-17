const ACCESS_TOKEN_MAX_AGE = 1 * 60 * 60 * 1000;
const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const getCookieBaseOptions = () => {
    const isProduction = process.env.NODE_ENV === 'production';

    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: 'strict',
        path: '/',
    };
};

const getAccessTokenCookieOptions = () => ({
    ...getCookieBaseOptions(),
    maxAge: ACCESS_TOKEN_MAX_AGE,
});

const getRefreshTokenCookieOptions = () => ({
    ...getCookieBaseOptions(),
    maxAge: REFRESH_TOKEN_MAX_AGE,
});

module.exports = {
    ACCESS_TOKEN_MAX_AGE,
    REFRESH_TOKEN_MAX_AGE,
    getAccessTokenCookieOptions,
    getRefreshTokenCookieOptions,
};
