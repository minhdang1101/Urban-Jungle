import React, { useMemo, useState, useEffect } from "react";
import { X, Trash2, ShoppingCart, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import cartService from "../../services/cartService";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const CartDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart: cartData, removeFromCart } = useCart();

  const totalAmount = useMemo(() => {
    if (!cartData || !cartData.products) return 0;
    return cartData.products.reduce((total, item) => {
      const price = item.price || item.product_id?.price || 0;
      return total + price * item.quantity;
    }, 0);
  }, [cartData]);

  const handleCheckout = () => {
    onClose();
    navigate("/checkout", { state: { cart: cartData, cartTotal: totalAmount } });
  };

  const handleViewCart = () => {
    onClose();
    navigate("/view", { state: { cart: cartData, cartTotal: totalAmount } });
  }

  return (
    <div className={`fixed inset-0 z-[60] transition-colors duration-300 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none delay-300'}`}>
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      >
      </div>

      <div className={`absolute right-0 top-0 bottom-0 w-full max-w-[400px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full text-primary">
              <ShoppingCart size={20} />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Your Cart</h2>
            <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-bold">{cartData?.products?.length || 0}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-red-500"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!cartData || !cartData.products || cartData.products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <ShoppingCart size={40} className="text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 text-sm mb-6 max-w-[200px]">Looks like you haven't added anything to your cart yet.</p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary-dark transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartData.products.map((item) => (
              <div
                key={item.id}
                className="group flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100"
              >
                <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h3 className="text-[15px] font-bold text-gray-800 leading-snug hover:text-primary transition-colors cursor-pointer line-clamp-2">
                      {item.name || item.product_id?.name}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1 bg-gray-100 inline-block px-2 py-0.5 rounded">
                      Category: {item.category || item.product_id?.category}
                    </p>
                  </div>
                  <div className="flex items-end justify-between mt-2">
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500 text-sm">{item.quantity} x</span>
                      <span className="text-primary font-bold text-lg">
                        {parseFloat(item.price || item.product_id?.price || 0).toLocaleString()} VND
                      </span>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product_id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartData?.products?.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
            <div className="flex justify-between items-end mb-2">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="text-2xl font-bold text-gray-900">
                {totalAmount.toLocaleString()} VND
              </span>
            </div>
            <p className="text-xs text-gray-400 mb-6">Tax and shipping calculated at checkout</p>

            <div className="space-y-3">
              <button
                onClick={handleCheckout}
                className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-dark transition-all transform hover:scale-[1.02] shadow-lg shadow-green-200 flex items-center justify-center gap-2"
              >
                <span>Checkout Now</span>
                <ArrowRight size={18} />
              </button>
              <button
                onClick={handleViewCart}
                className="w-full bg-white text-gray-700 border border-gray-200 font-bold py-3.5 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                View Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
