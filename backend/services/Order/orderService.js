const Order = require('../../models/Order');

const createOrder = async (orderData) => {
    const order = await Order.create(orderData);
    return order;
};

const getAllOrders = async () => {
    return await Order.find().populate('user', 'full_name email');
};

const getOrderById = async (id) => {
    return await Order.findById(id);
};

const getOrdersByUser = async (userId) => {
    return await Order.find({ user: userId }).sort({ createdAt: -1 });
};

const updateOrder = async (id, updateData) => {
    return await Order.findByIdAndUpdate(id, updateData, { new: true });
};

const deleteOrder = async (id) => {
    return await Order.findByIdAndDelete(id);
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrdersByUser,
    getOrderById,
    updateOrder,
    deleteOrder
};