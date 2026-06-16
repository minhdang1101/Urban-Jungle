const { successResponse, errorResponse } = require('../utils/responseHandler');
const cartService = require('../services/Cart/cartService');

const getCart = async (req, res) => {
    try {
        const cart = await cartService.getCart(req.user.id);
        successResponse(res, 200, cart, 'Cart retrieved successfully');
    } catch (error) {
        errorResponse(res, error.message);
    }
};

const addProductToCart = async (req, res) => {
    try {
        const quantity = req.body.quantity || 1;
        const cart = await cartService.addProductToCart(req.user.id, req.body.productId, quantity);
        successResponse(res, 200, cart, 'Product added to cart successfully');
    } catch (error) {
        errorResponse(res, 500, error.message);
    }
};

const removeProductFromCart = async (req, res) => {
    try {
        const cart = await cartService.removeProductFromCart(req.user.id, req.body.productId);
        successResponse(res, 200, cart, 'Product removed from cart successfully');
    } catch (error) {
        errorResponse(res, error.message);
    }
};

const updateProductQuantityInCart = async (req, res) => {
    try {
        const cart = await cartService.updateProductQuantityInCart(req.user.id, req.body.productId, req.body.quantity);
        successResponse(res, 200, cart, 'Product quantity updated successfully');
    } catch (error) {
        errorResponse(res, error.message);
    }
};

module.exports = {
    getCart,
    addProductToCart,
    removeProductFromCart,
    updateProductQuantityInCart
};
