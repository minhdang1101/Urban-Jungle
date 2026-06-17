const express = require('express');
const { verifyToken } = require('../middleware/authMiddleware');
const { createRateLimiter } = require('../middleware/rateLimitMiddleware');
const { validateLoginInput, validateRegisterInput } = require('../middleware/validationMiddleware');
const router = express.Router();
const authController = require('../controllers/authController');

const authRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 10,
    message: 'Too many authentication attempts, please try again in a few minutes.',
});

router.post('/google-login', authRateLimiter, authController.googleLogin);
router.post('/facebook-login', authRateLimiter, authController.facebookLogin);
router.post('/login', authRateLimiter, validateLoginInput, authController.login);
router.post('/refresh', authRateLimiter, authController.refresh);
router.post('/logout', authController.logout);
router.post('/register', authRateLimiter, validateRegisterInput, authController.register);
router.get('/me', verifyToken, authController.getMe);
const upload = require('../middleware/uploadMiddleware');

router.put('/update-profile', verifyToken, upload.single('avatar'), authController.updateProfile);

router.post('/add-address', verifyToken, authController.addAddress);
router.put('/update-address', verifyToken, authController.updateAddress);
router.delete('/delete-address', verifyToken, authController.deleteAddress);

module.exports = router;
