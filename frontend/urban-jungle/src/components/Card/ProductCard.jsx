import React from 'react';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useToast();
    const { addToCart } = useCart();
    const productId = product.id || product._id;

    const handleCardClick = () => {
        if (!productId) {
            console.error('Product ID is missing:', product);
            return;
        }

        navigate(`/shop/product/${productId}`);
    };

    const handleAddToCart = async (event) => {
        event.stopPropagation();

        if (!user) {
            showToast('Please login to add items to cart!');
            navigate('/login');
            return;
        }

        await addToCart(product._id || product.id);
    };

    return (
        <div className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-white/70 bg-white shadow-[0_18px_50px_-24px_rgba(36,65,22,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(36,65,22,0.45)]">
            <div className="relative overflow-hidden bg-[#F5F5F5]">
                <img
                    onClick={handleCardClick}
                    src={product.image}
                    alt={product.name}
                    className="aspect-[4/4.8] w-full cursor-pointer object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/25 to-transparent"></div>
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
                    {product.category || 'Indoor plant'}
                </div>
                <button
                    type="button"
                    onClick={handleAddToCart}
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-md transition-all duration-300 hover:bg-primary hover:text-white"
                    aria-label="Add to cart"
                >
                    <ShoppingBag size={18} />
                </button>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center justify-between">
                    <div className="flex text-gray-300">
                        {[...Array(5)].map((_, index) => (
                            <Star key={index} size={16} fill="currentColor" className="text-yellow-400" />
                        ))}
                    </div>
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-gray-400">Plant pick</span>
                </div>

                <h3 className="line-clamp-2 text-lg font-bold text-dark transition-colors group-hover:text-secondary">{product.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                    Healthy foliage and a calm, easy look for bedrooms, desks, and living room corners.
                </p>

                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-gray-400">Price</p>
                        <p className="mt-1 text-xl font-bold text-dark">
                            {product.price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleCardClick}
                        className="inline-flex items-center gap-2 rounded-full bg-lime-50 px-4 py-2 text-sm font-semibold text-secondary transition hover:bg-lime-100"
                    >
                        View
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
