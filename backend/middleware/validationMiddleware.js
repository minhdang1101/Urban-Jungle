const mongoose = require('mongoose');
const { errorResponse } = require('../utils/responseHandler');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{8,20}$/;
const ALLOWED_PAYMENT_METHODS = new Set(['bank_transfer', 'cod']);

const isNonEmptyString = (value, maxLength = 255) => (
    typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxLength
);

const sanitizeString = (value) => (typeof value === 'string' ? value.trim() : value);

const validateLoginInput = (req, res, next) => {
    const { email, password } = req.body;

    if (!EMAIL_REGEX.test(sanitizeString(email) || '')) {
        return errorResponse(res, 400, 'A valid email is required');
    }

    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
        return errorResponse(res, 400, 'Password must be between 8 and 128 characters');
    }

    req.body.email = sanitizeString(email).toLowerCase();
    return next();
};

const validateRegisterInput = (req, res, next) => {
    const { full_name, email, password, phone } = req.body;

    if (!isNonEmptyString(full_name, 80)) {
        return errorResponse(res, 400, 'Full name is required and must be 80 characters or fewer');
    }

    if (!EMAIL_REGEX.test(sanitizeString(email) || '')) {
        return errorResponse(res, 400, 'A valid email is required');
    }

    if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
        return errorResponse(res, 400, 'Password must be between 8 and 128 characters');
    }

    if (phone && !PHONE_REGEX.test(sanitizeString(phone))) {
        return errorResponse(res, 400, 'Phone number format is invalid');
    }

    req.body.full_name = sanitizeString(full_name);
    req.body.email = sanitizeString(email).toLowerCase();
    if (phone) req.body.phone = sanitizeString(phone);
    return next();
};

const normalizeCheckoutPayload = (body) => {
    const rawItems = Array.isArray(body.orderItems)
        ? body.orderItems
        : Array.isArray(body.items)
            ? body.items
            : [];

    const orderItems = rawItems.map((item) => ({
        name: sanitizeString(item.name) || 'Plant item',
        qty: Number(item.qty ?? item.quantity),
        image: sanitizeString(item.image) || '',
        price: Number(item.price),
        product: item.product,
    }));

    const rawShipping = body.shippingAddress || {};
    const shippingAddress = {
        address: sanitizeString(rawShipping.address || rawShipping.detail),
        city: sanitizeString(rawShipping.city || rawShipping.type || 'Unknown'),
        phone: sanitizeString(rawShipping.phone),
    };

    const totalPrice = Number(body.totalPrice ?? body.totalAmount);
    const paymentMethod = sanitizeString(body.paymentMethod);
    const notes = isNonEmptyString(body.notes, 500) ? sanitizeString(body.notes) : undefined;

    return {
        orderItems,
        shippingAddress,
        paymentMethod,
        totalPrice,
        notes,
    };
};

const validateOrderInput = (req, res, next) => {
    const normalized = normalizeCheckoutPayload(req.body);

    if (!normalized.orderItems.length) {
        return errorResponse(res, 400, 'At least one order item is required');
    }

    for (const item of normalized.orderItems) {
        if (!mongoose.Types.ObjectId.isValid(item.product)) {
            return errorResponse(res, 400, 'Order item product id is invalid');
        }

        if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 100) {
            return errorResponse(res, 400, 'Order item quantity must be between 1 and 100');
        }

        if (!Number.isFinite(item.price) || item.price < 0) {
            return errorResponse(res, 400, 'Order item price is invalid');
        }
    }

    if (!isNonEmptyString(normalized.shippingAddress.address, 250)) {
        return errorResponse(res, 400, 'Shipping address is required');
    }

    if (!isNonEmptyString(normalized.shippingAddress.city, 120)) {
        return errorResponse(res, 400, 'Shipping city is required');
    }

    if (!PHONE_REGEX.test(normalized.shippingAddress.phone || '')) {
        return errorResponse(res, 400, 'Shipping phone number is invalid');
    }

    if (!ALLOWED_PAYMENT_METHODS.has(normalized.paymentMethod)) {
        return errorResponse(res, 400, 'Payment method is invalid');
    }

    if (!Number.isFinite(normalized.totalPrice) || normalized.totalPrice < 0) {
        return errorResponse(res, 400, 'Total price is invalid');
    }

    req.body = {
        ...req.body,
        ...normalized,
    };
    return next();
};

module.exports = {
    validateLoginInput,
    validateRegisterInput,
    validateOrderInput,
};
