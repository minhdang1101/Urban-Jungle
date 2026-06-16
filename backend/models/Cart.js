const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    products: [
        {
            product_id: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },
            category: String,
            name: String,
            image: String,

            quantity: {
                type: Number,
                required: true,
                min: 1
            },

            price: {
                type: Number,
                required: true
            }
        }
    ],
    cart_total: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

cartSchema.virtual('products.subtotal').get(function () {
    return this.products.reduce((total, product) => total + product.price * product.quantity, 0);
});

module.exports = mongoose.model("Cart", cartSchema);