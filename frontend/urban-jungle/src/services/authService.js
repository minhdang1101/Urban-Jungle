import api from './api';

const authService = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },

    logout: async () => {
        const response = await api.post('/auth/logout');
        return response.data;
    },

    googleLogin: async (token) => {
        const response = await api.post('/auth/google-login', { googleAccessToken: token });
        return response.data;
    },

    facebookLogin: async (accessToken, userID) => {
        const response = await api.post('/auth/facebook-login', { accessToken, userID });
        return response.data;
    },

    getCurrentUser: async () => {
        const response = await api.get('/auth/me');
        return response.data;
    },

    updateProfile: async (userData) => {
        const config = userData instanceof FormData ? { headers: { 'Content-Type': 'multipart/form-data' } } : {};
        const response = await api.put('/auth/update-profile', userData, config);
        return response.data;
    },

    addAddress: async (addressData) => {
        const response = await api.post('/auth/add-address', addressData);
        return response.data;
    },

    updateAddress: async (addressData) => {
        const response = await api.put('/auth/update-address', addressData);
        return response.data;
    },

    deleteAddress: async (id) => {
        const response = await api.delete('/auth/delete-address', { data: { id } });
        return response.data;
    },
};

export default authService;
