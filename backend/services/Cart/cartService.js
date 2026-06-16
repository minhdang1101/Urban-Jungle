const Cart = require("../../models/Cart");
const Product = require("../../models/Product");

const getCart = async (userId) => {
    const cart = await Cart.findOne({ user_id: userId });
    return cart;
};

const addProductToCart = async (userId, productId, quantity = 1) => {
    const product = await Product.findById(productId);
    if (!product) {
        throw new Error("Product not found");
    }

    let cart = await getCart(userId);
    if (!cart) {
        cart = await Cart.create({
            user_id: userId,
            products: [{
                product_id: productId,
                category: product.category,
                name: product.name,
                image: product.image,
                price: product.price,
                quantity: quantity
            }]
        });
        return cart;
    }

    const itemIndex = cart.products.findIndex(p => p.product_id.toString() === productId.toString());

    if (itemIndex > -1) {
        cart.products[itemIndex].quantity += quantity;
    } else {
        cart.products.push({
            product_id: productId,
            name: product.name,
            category: product.category,
            image: product.image,
            price: product.price,
            quantity: quantity
        });
    }
    return await cart.save();
};

const removeProductFromCart = async (userId, productId) => {
    const cart = await getCart(userId);
    if (!cart) {
        return;
    }
    cart.products = cart.products.filter(product => product.product_id.toString() !== productId.toString());
    return await cart.save();
};

const updateProductQuantityInCart = async (userId, productId, quantity) => {
    const cart = await getCart(userId);
    if (!cart) {
        return;
    }
    cart.products = cart.products.map(product => {
        if (product.product_id.toString() === productId.toString()) {
            product.quantity = quantity;
        }
        return product;
    });
    return await cart.save();
};

module.exports = {
    getCart,
    addProductToCart,
    removeProductFromCart,
    updateProductQuantityInCart
};

