import React, { useState, useMemo } from "react";
import { X } from "lucide-react";
import Header from "../../components/Header/HeaderShop/Header";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";


const CartPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const initialCart = location.state?.cart || [];
  const [cart, setCart] = useState(initialCart);

  const [couponCode, setCouponCode] = useState("");
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    navigate("/checkout", { state: { cart: cart, cartTotal: subtotal } });
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const subtotal = useMemo(() => {
    if (!cart || !cart.products) return 0;
    return cart.products.reduce((total, item) => {
      const price = item.price || item.product_id?.price || 0;
      return total + price * item.quantity;
    }, 0);
  }, [cart]);


  return (
    <>
      <Header
        cartCount={cart.length}
        cart={cart}
        removeFromCart={removeFromCart}
      />
      <div className="min-h-screen bg-white py-[120px] px-4 font-sans text-gray-700">
        <div className="container mx-auto max-w-6xl">
          <h1 className="mb-10 section-title">Cart</h1>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-3">
              <div className="border border-gray-200">
                <div className="hidden md:grid grid-cols-12 gap-4 border-b bg-gray-50/50 p-4 font-bold text-gray-800 text-sm">
                  <div className="col-span-6 md:col-span-6 pl-20">Product</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Subtotal</div>
                </div>

                {cart.products.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center border-b p-4 text-sm relative"
                  >
                    <div className="col-span-12 md:col-span-6 flex items-center gap-6">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="group flex h-6 w-6 items-center justify-center rounded-full border border-gray-300 text-gray-400 hover:border-red-500 hover:text-red-500 transition-colors"
                      >
                        <X size={14} />
                      </button>

                      <div className="h-20 w-20 flex-shrink-0 bg-gray-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover mix-blend-multiply"
                        />
                      </div>

                      <span className="font-medium text-dark cursor-pointer hover:text-primary hover:underline">
                        {item.name}
                      </span>
                    </div>

                    <div className="col-span-4 md:col-span-2 text-center text-gray-500 md:block hidden">
                      {item.price.toLocaleString()} VND
                    </div>

                    <div className="col-span-12 md:col-span-2 flex justify-center">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, parseInt(e.target.value) || 1)
                        }
                        className="w-16 input-field p-2 text-center"
                      />
                    </div>

                    <div className="col-span-12 md:col-span-2 text-right font-medium text-gray-500 md:block flex justify-between items-center md:static mt-2 md:mt-0">
                      <span className="md:hidden font-bold">Subtotal:</span>
                      <span>{(item.price * item.quantity).toLocaleString()} VND</span>
                    </div>
                  </div>
                ))}

                <div className="flex flex-col md:flex-row justify-between items-center p-4 gap-4">
                  <div className="flex w-full md:w-auto gap-2">
                    <input
                      type="text"
                      placeholder="Coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 md:w-48 input-field px-4 py-2 text-sm"
                    />
                    <button className="btn btn-primary rounded-full text-sm">
                      Apply coupon
                    </button>
                  </div>

                  <button className="w-full md:w-auto rounded-full bg-[#E0E0E0] px-6 py-2 text-sm font-bold text-gray-500 transition-colors hover:bg-gray-300 disabled:opacity-50">
                    Update cart
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 lg:col-start-2">
              <div className="border border-gray-200 bg-white p-8">
                <h2 className="mb-6 text-2xl font-bold text-dark">
                  Cart totals
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between border-b pb-4 text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-500">
                      {subtotal.toLocaleString()} VND
                    </span>
                  </div>

                  <div className="flex justify-between border-b pb-4 text-sm">
                    <span className="text-gray-600">Total</span>
                    <span className="text-xl font-bold text-gray-500">
                      {subtotal.toLocaleString()} VND
                    </span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="btn btn-primary w-full rounded-full py-4 text-sm uppercase tracking-wide mt-4">
                    Proceed to checkout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CartPage;
