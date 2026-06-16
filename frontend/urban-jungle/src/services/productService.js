import api from './api';

const productService = {
    getProducts: async (params) => {
        const response = await api.get('/products', { params });
        return response.data;
    },

    getProductById: async (id) => {
        const response = await api.get(`/products/${id}`);
        return response.data;
    },

    getCategories: async () => {
        const response = await api.get('/products/categories');
        return response.data;
    },

    createProductReview: async (productId, reviewData) => {
        const response = await api.post(`/products/${productId}/reviews`, reviewData);
        return response.data;
    }
};

export default productService;
