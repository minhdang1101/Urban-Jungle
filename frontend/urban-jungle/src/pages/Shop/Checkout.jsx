import React, { useState } from "react";
import PaymentQR from "../../components/QRPayments/PaymentQR";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import Header from "../../components/Header/HeaderShop/Header";
import Footer from "../../components/Footer/Footer";
import { useAuth } from "../../context/AuthContext";
import orderService from "../../services/orderService";

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, cartTotal } = location.state || { cart: [], cartTotal: 0 };
  const [paymentMethod, setPaymentMethod] = useState("bank_transfer");
  const [orderId] = useState(() => Date.now());
  const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
  const [orderNotes, setOrderNotes] = useState("");

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to place an order.");
      return;
    }

    if (!user.addresses || user.addresses.length === 0) {
      alert("Please add an address to your profile before placing an order.");
      return;
    }

    const selectedAddress = user.addresses[selectedAddressIndex];

    const orderData = {
      user: user._id,
      items: cart.map(item => ({
        product: item.id || item._id,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: cartTotal,
      shippingAddress: selectedAddress,
      paymentMethod: paymentMethod,
      notes: orderNotes
    };

    try {
      await orderService.createOrder(orderData);
      alert(`Order placed successfully! Order ID: ${orderId}`);
      navigate('/shop');
    } catch (error) {
      console.error("Failed to place order:", error);
      alert("Failed to place order. Please try again.");
    }
  };

  if (!cart || cart.length === 0) {
    return <Navigate to="/shop" replace />;
  }

  return (
    <>
      <Header
        cartCount={cart.length}
        cart={cart}
      />
      <div className="min-h-screen bg-white py-[120px] px-4 font-roboto text-[#1A1A1A]">
        <div className="mx-auto max-w-7xl px-4 md:px-0">
          <h1 className="mb-12 text-center text-4xl font-bold md:text-5xl text-dark">Checkout</h1>

          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 gap-12 lg:grid-cols-3"
          >
            <div className="lg:col-span-2 space-y-8 animate-fade-in-up">
              <div className="rounded-2xl bg-white p-0 md:p-8">
                <h2 className="mb-8 text-2xl font-bold text-dark flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm text-white">1</span>
                  Billing Information
                </h2>

                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <p className="text-sm text-gray-500 mb-1">Full Name</p>
                    <p className="font-semibold text-gray-900">{user?.full_name || "N/A"}</p>
                  </div>
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="font-semibold text-gray-900">{user?.email || "N/A"}</p>
                  </div>
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 md:col-span-2">
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <p className="font-semibold text-gray-900">{user?.phone || "N/A"}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="mb-4 text-lg font-bold text-gray-800">Select Shipping Address</h3>
                  {user?.addresses && user.addresses.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                      {user.addresses.map((addr, index) => (
                        <label
                          key={index}
                          className={`relative cursor-pointer rounded-xl border p-4 transition-all duration-200 ${selectedAddressIndex === index ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-gray-200 hover:border-gray-300"}`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="address"
                              className="mt-1 h-4 w-4 accent-primary"
                              checked={selectedAddressIndex === index}
                              onChange={() => setSelectedAddressIndex(index)}
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-gray-900">{addr.detail}</span>
                                {addr.isDefault && <span className="badge bg-primary text-white">Default</span>}
                              </div>
                              <p className="text-sm text-gray-600">{addr.name} - {addr.phone}</p>
                              <p className="text-xs text-gray-500 capitalize">{addr.type} Address</p>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-yellow-800">
                      No addresses found. <a href="/profile" className="font-bold underline hover:text-yellow-900">Please add an address in your profile</a>.
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h2 className="mb-6 text-2xl font-bold text-dark flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm text-white">2</span>
                    Additional information
                  </h2>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Order notes (optional)
                    </label>
                    <textarea
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="Notes about your order, e.g. special notes for delivery."
                      className="h-32 w-full resize-none input-field focus:bg-white"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="sticky top-24 rounded-2xl border border-gray-100 bg-white p-8 shadow-xl">
                <h2 className="mb-6 text-2xl font-bold text-dark">Your Order</h2>

                <div className="mb-6 max-h-[300px] overflow-y-auto space-y-4 border-b border-gray-100 pb-6 scrollbar-thin scrollbar-thumb-gray-200">
                  {cart.products.map((item) => (
                    <div key={item.id} className="flex justify-between items-center text-sm group">
                      <div className="flex items-center gap-3">
                        {item.image && <img src={item.image} alt={item.name} className="h-12 w-12 rounded object-cover" />}
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-gray-900">
                        {(item.price * item.quantity).toLocaleString("vi-VN")}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-6">
                  <span className="text-lg font-bold text-gray-800">Total</span>
                  <span className="text-2xl font-bold text-secondary">
                    {cartTotal.toLocaleString("vi-VN")} <span className="text-sm text-gray-500 font-normal">VND</span>
                  </span>
                </div>

                <div className="mb-8 space-y-3">
                  <h3 className="font-bold text-gray-900 mb-4">Payment Method</h3>

                  <label className={`block cursor-pointer rounded-xl border p-4 transition-all duration-200 ${paymentMethod === "bank_transfer" ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-gray-200 hover:border-gray-300"}`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "bank_transfer"}
                        onChange={() => setPaymentMethod("bank_transfer")}
                        className="h-4 w-4 accent-primary"
                      />
                      <span className="font-semibold text-gray-900">Direct Bank Transfer</span>
                    </div>
                    {paymentMethod === "bank_transfer" && (
                      <div className="mt-4 overflow-hidden rounded-lg bg-white p-4 shadow-inner animate-in slide-in-from-top-2 duration-300">
                        <p className="mb-3 text-xs text-gray-500">Scan QR code to pay instantly.</p>
                        <PaymentQR amountVND={cartTotal} orderId={orderId} />
                      </div>
                    )}
                  </label>

                  <label className={`block cursor-pointer rounded-xl border p-4 transition-all duration-200 ${paymentMethod === "cod" ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-gray-200 hover:border-gray-300"}`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="h-4 w-4 accent-[#8BC34A]"
                      />
                      <span className="font-semibold text-gray-900">Cash on Delivery</span>
                    </div>
                    {paymentMethod === "cod" && (
                      <p className="mt-2 text-sm text-gray-600 animate-in slide-in-from-top-1">
                        Pay with cash upon delivery.
                      </p>
                    )}
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!user || !user.addresses || user.addresses.length === 0}
                  className="btn btn-primary w-full rounded-full py-4 text-base uppercase shadow-lg hover:shadow-xl">
                  Place Order
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CheckoutPage;
