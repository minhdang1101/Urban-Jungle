const express = require('express');
const { verifyToken } = require('../middleware/authMiddleware');
const router = express.Router();
const authController = require('../controllers/authController');
router.post('/google-login', authController.googleLogin);
router.post('/facebook-login', authController.facebookLogin);
router.post('/login', authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);
router.post('/register', authController.register);
router.get('/me', verifyToken, authController.getMe);
const upload = require('../middleware/uploadMiddleware');

router.put('/update-profile', verifyToken, upload.single('avatar'), authController.updateProfile);

router.post('/add-address', verifyToken, authController.addAddress);
router.put('/update-address', verifyToken, authController.updateAddress);
router.delete('/delete-address', verifyToken, authController.deleteAddress);

module.exports = router;