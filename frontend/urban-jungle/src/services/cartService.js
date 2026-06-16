import api from './api';

const cartService = {
    getCart: async (userId) => {
        const response = await api.get(`/cart/${userId}`);
        return response.data;
    },
    addProductToCart: async (userId, productId) => {
        const response = await api.post(`/cart/${userId}`, { productId });
        return response.data;
    },
    removeProductFromCart: async (userId, productId) => {
        const response = await api.delete(`/cart/${userId}`, { data: { productId } });
        return response.data;
    },
    updateProductQuantityInCart: async (userId, productId, quantity) => {
        const response = await api.put(`/cart/${userId}`, { productId, quantity });
        return response.data;
    }
};

export default cartService;