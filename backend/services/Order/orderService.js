const Order = require('../../models/Order');

const createOrder = async (orderData) => {
    return Order.create(orderData);
};

const getAllOrders = async () => {
    return Order.find().populate('user', 'full_name email');
};

const getOrderById = async (id) => {
    return Order.findById(id).populate('user', 'full_name email');
};

const getOrdersByUser = async (userId) => {
    return Order.find({ user: userId }).sort({ createdAt: -1 });
};

const updateOrder = async (id, updateData) => {
    return Order.findByIdAndUpdate(id, updateData, { new: true });
};

const deleteOrder = async (id) => {
    return Order.findByIdAndDelete(id);
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrdersByUser,
    getOrderById,
    updateOrder,
    deleteOrder,
};
