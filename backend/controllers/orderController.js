const { successResponse, errorResponse } = require('../utils/responseHandler');
const orderService = require('../services/Order/orderService');

const ensureOrderOwner = (order, userId) => {
    if (!order) {
        return { ok: false, statusCode: 404, message: 'Order not found' };
    }

    const ownerId = order.user?._id?.toString?.() || order.user?.toString?.();
    if (ownerId !== userId) {
        return { ok: false, statusCode: 403, message: 'Forbidden' };
    }

    return { ok: true };
};

const createOrder = async (req, res) => {
    try {
        const order = await orderService.createOrder({
            user: req.user.id,
            orderItems: req.body.orderItems,
            shippingAddress: req.body.shippingAddress,
            paymentMethod: req.body.paymentMethod,
            totalPrice: req.body.totalPrice,
            notes: req.body.notes,
        });
        return successResponse(res, 201, order, 'Order created successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await orderService.getOrdersByUser(req.user.id);
        return successResponse(res, 200, orders, 'Orders retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const getOrderById = async (req, res) => {
    try {
        const order = await orderService.getOrderById(req.params.id);
        const authorization = ensureOrderOwner(order, req.user.id);
        if (!authorization.ok) {
            return errorResponse(res, authorization.statusCode, authorization.message);
        }

        return successResponse(res, 200, order, 'Order retrieved successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const updateOrder = async (req, res) => {
    try {
        const currentOrder = await orderService.getOrderById(req.params.id);
        const authorization = ensureOrderOwner(currentOrder, req.user.id);
        if (!authorization.ok) {
            return errorResponse(res, authorization.statusCode, authorization.message);
        }

        if (currentOrder.isPaid) {
            return errorResponse(res, 400, 'Paid orders cannot be modified');
        }

        const allowedUpdateData = {
            paymentMethod: req.body.paymentMethod,
            shippingAddress: req.body.shippingAddress,
        };
        const order = await orderService.updateOrder(req.params.id, allowedUpdateData);
        return successResponse(res, 200, order, 'Order updated successfully');
    } catch (error) {
        return errorResponse(res, 500, error.message);
    }
};

const deleteOrder = async (req, res) => {
    try {
        const currentOrder = await orderService.getOrderById(req.params.id);
        const authorization = ensureOrderOwner(currentOrder, req.user.id);
        if (!authorization.ok) {
            return errorResponse(res, authorization.statusCode, authorization.message);
        }

        if (currentOrder.isPaid) {
            return errorResponse(res, 400, 'Paid orders cannot be deleted');
        }

        await orderService.deleteOrder(req.params.id);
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
    getMyOrders,
};
