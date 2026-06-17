const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { verifyToken } = require('../middleware/authMiddleware');
const { ensureSameUser } = require('../middleware/authorizationMiddleware');

router.get('/:userId', verifyToken, ensureSameUser, cartController.getCart);
router.post('/:userId', verifyToken, ensureSameUser, cartController.addProductToCart);
router.delete('/:userId', verifyToken, ensureSameUser, cartController.removeProductFromCart);
router.put('/:userId', verifyToken, ensureSameUser, cartController.updateProductQuantityInCart);

module.exports = router;
