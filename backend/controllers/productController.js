const { successResponse, errorResponse } = require('../utils/responseHandler');
const productService = require('../services/Product/productService');

const getProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts(req.query);
        return successResponse(res, 200, products, 'Products retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await productService.getProductById(req.params.id);
        if (product) {
            return successResponse(res, 200, product, 'Product retrieved successfully');
        } else {
            return errorResponse(res, 404, 'Product not found');
        }
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const createProduct = async (req, res) => {
    try {
        const newProduct = await productService.createProduct(req.body);
        return successResponse(res, 201, newProduct, 'Product created successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await productService.updateProduct(req.params.id, req.body);
        return successResponse(res, 200, updatedProduct, 'Product updated successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const deleteProduct = async (req, res) => {
    try {
        await productService.deleteProduct(req.params.id);
        return successResponse(res, 200, null, 'Product removed');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getCategories = async (req, res) => {
    try {
        const categories = await productService.getCategories();
        return successResponse(res, 200, categories, 'Categories retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const createProductReview = async (req, res) => {
    try {
        const review = await productService.createProductReview(req.params.id, req.body);
        return successResponse(res, 201, review, 'Review created successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
}


module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getCategories,
    createProductReview
};