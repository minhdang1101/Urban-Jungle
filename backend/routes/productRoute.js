const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getCategories,
    createProductReview
} = require('../controllers/productController');
const { verifyToken } = require('../middleware/authMiddleware');
router.route('/categories')
    .get(getCategories);

router.route('/')
    .get(getProducts)
    .post(createProduct);
router.route('/:id')
    .get(getProductById)
    .put(updateProduct)
    .delete(deleteProduct);
router.route('/:id/reviews')
    .post(verifyToken, createProductReview);

module.exports = router;