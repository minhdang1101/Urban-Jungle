const { successResponse, errorResponse } = require('../utils/responseHandler');
const Order = require('../models/Order');
const orderService = require('../services/Order/orderService');

const createOrder = async (req, res) => {
    try {
        const order = await orderService.createOrder(req.body);
        return successResponse(res, 201, order, 'Order created successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await orderService.getAllOrders();
        return successResponse(res, 200, orders, 'Orders retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getOrderById = async (req, res) => {
    try {
        const order = await orderService.getOrderById(req.params.id);
        if (order) {
            return successResponse(res, 200, order, 'Order retrieved successfully');
        } else {
            return errorResponse(res, 404, 'Order not found');
        }
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const updateOrder = async (req, res) => {
    try {
        const order = await orderService.updateOrder(req.params.id, req.body);
        if (order) {
            return successResponse(res, 200, order, 'Order updated successfully');
        } else {
            return errorResponse(res, 404, 'Order not found');
        }
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const deleteOrder = async (req, res) => {
    try {
        await orderService.deleteOrder(req.params.id)
        return successResponse(res, 200, null, 'Order removed');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getMyOrders = async (req, res) => {
    try {
        const orders = await orderService.getOrdersByUser(req.user.id);
        return successResponse(res, 200, orders, 'My orders retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

module.exports = {
    createOrder,
    getOrders,
    getOrderById,
    updateOrder,
    deleteOrder,
    getMyOrders
};
