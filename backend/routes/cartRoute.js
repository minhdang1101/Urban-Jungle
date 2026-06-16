const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/:userId', verifyToken, cartController.getCart);
router.post('/:userId', verifyToken, cartController.addProductToCart);
router.delete('/:userId', verifyToken, cartController.removeProductFromCart);
router.put('/:userId', verifyToken, cartController.updateProductQuantityInCart);

module.exports = router;
