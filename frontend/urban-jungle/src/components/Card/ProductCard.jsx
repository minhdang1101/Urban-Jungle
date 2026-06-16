import React from 'react';
import { ShoppingBag, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product, addToCart }) => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useToast();
    const { addToCart: addToCartContext } = useCart();

    const handleCardClick = () => {
        const productId = product.id || product._id;
        if (!productId) {
            console.error('Product ID is missing:', product);
            return;
        }
        navigate(`/shop/product/${productId}`);
    };
    const handleAddToCart = async (e) => {
        e.stopPropagation();
        if (!user) {
            showToast("Please login to add items to cart!");
            navigate('/login');
            return;
        }
        // Use context function which handles service call + state refresh + toast
        const success = await addToCartContext(product._id || product.id);
        // Toast is handled inside context, but if we need custom logic we can add here
        /*
        try {
            await cartService.addProductToCart(user._id, product._id || product.id);
            showToast("Product added to cart!");
        } catch (error) {
            console.error("Failed to add to cart:", error);
            showToast("Failed to add to cart.");
        }
        */
    };

    return (
        <div className="group cursor-pointer transition-all font-roboto duration-300 hover:-translate-y-2 hover:shadow-xl rounded-lg overflow-hidden bg-white">
            <div className="relative mb-5 overflow-hidden bg-[#F5F5F5]">
                <img
                    onClick={handleCardClick}
                    src={product.image}
                    alt={product.name}
                    className="h-[400px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button
                    onClick={handleAddToCart}
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:bg-primary hover:text-white translate-y-4 group-hover:translate-y-0"
                    aria-label="Add to cart"
                >
                    <ShoppingBag size={18} />
                </button>
            </div>
            <div className="text-left p-4">
                <div className="mb-2 flex text-gray-300">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" className="text-yellow-400" />
                    ))}
                </div>
                <h3 className="text-lg font-bold text-dark group-hover:text-secondary transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.category}</p>
                <p className="mt-2 font-medium text-dark font-roboto">{product.price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}</p>
            </div>
        </div>
    );
};

export default ProductCard;