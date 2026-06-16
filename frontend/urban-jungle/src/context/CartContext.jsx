import React, { createContext, useContext, useState, useEffect } from 'react';
import cartService from '../services/cartService';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const { showToast } = useToast();

    const fetchCart = async () => {
        if (!user) {
            setCart(null);
            return;
        }
        try {
            setLoading(true);
            const response = await cartService.getCart(user._id);
            setCart(response.data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };

    console.log(cart);

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            showToast('Please login to add items to cart!');
            return false;
        }
        try {
            await cartService.addProductToCart(user._id, productId, quantity);
            showToast('Product added to cart!');
            await fetchCart();
            return true;
        } catch (error) {
            console.error('Error adding to cart:', error);
            showToast('Failed to add to cart.');
            return false;
        }
    };

    const removeFromCart = async (itemId) => {
        if (!user) return;

        // Optimistic update
        const previousCart = cart;
        setCart(prev => ({
            ...prev,
            products: prev.products.filter(item => item.product_id !== itemId)
        }));

        try {
            await cartService.removeProductFromCart(user._id, itemId);
            showToast('Item removed from cart');
            fetchCart();
        } catch (error) {
            console.error('Error removing from cart:', error);
            showToast('Failed to remove item.');
            setCart(previousCart);
        }
    };

    const cartCount = cart?.products?.length || 0;

    return (
        <CartContext.Provider value={{ cart, cartCount, loading, addToCart, removeFromCart, refreshCart: fetchCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
