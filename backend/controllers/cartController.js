const { successResponse, errorResponse } = require('../utils/responseHandler');
const cartService = require('../services/Cart/cartService');

const getCart = async (req, res) => {
    try {
        const cart = await cartService.getCart(req.user.id);
        return successResponse(res, 200, cart, 'Cart retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const addProductToCart = async (req, res) => {
    try {
        const quantity = Number(req.body.quantity || 1);
        const cart = await cartService.addProductToCart(req.user.id, req.body.productId, quantity);
        return successResponse(res, 200, cart, 'Product added to cart successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const removeProductFromCart = async (req, res) => {
    try {
        const cart = await cartService.removeProductFromCart(req.user.id, req.body.productId);
        return successResponse(res, 200, cart, 'Product removed from cart successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const updateProductQuantityInCart = async (req, res) => {
    try {
        const cart = await cartService.updateProductQuantityInCart(req.user.id, req.body.productId, req.body.quantity);
        return successResponse(res, 200, cart, 'Product quantity updated successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

module.exports = {
    getCart,
    addProductToCart,
    removeProductFromCart,
    updateProductQuantityInCart,
};
