import React, { useState, memo } from "react";
import { ArrowLeft, MapPin, CreditCard, Package, Calendar } from "lucide-react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/HeaderShop/Header";
import cartService from "../../services/cartService";

const orderData = {
  id: "#ORD-7782",
  date: "Oct 24, 2023",
  status: "Delivered",
  paymentMethod: "Credit Card ending in 4242",
  shippingAddress: "123 Green Street, Hanoi, Vietnam",
  items: [
    {
      name: "Golden Glow",
      price: 85.0,
      qty: 2,
      image:
        "https://images.unsplash.com/photo-1598887142487-3c834d91e427?w=100",
    },
    {
      name: "Zen Bamboo",
      price: 55.0,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=100",
    },
  ],
  subtotal: 225.0,
  shipping: 15.0,
  discount: 10.0,
  total: 230.0,
};

const OrderDetailPage = memo(() => {
  const navigate = useNavigate();
  const { id } = useParams();
  const order = { ...orderData, id: id || orderData.id };
  const location = useLocation();
  const { cart = [], cartTotal = 0 } = location.state || {};
  const [localCart, setLocalCart] = useState(cart);

  const removeFromCart = async (id) => {
    try {
      const response = await cartService.removeProductFromCart(id);
      console.log(response);
      // setLocalCart((prevCart) => prevCart.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Header
        cartCount={localCart.length}
        cart={localCart}
        removeFromCart={removeFromCart}
      />
      <div className="min-h-screen bg-gray-50 py-[120px] px-4 font-sans">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate(-1)}
              className="p-2 bg-white border border-gray-200 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A1A]">
                Order Details
              </h1>
              <p className="text-sm text-gray-500">
                View details for order{" "}
                <span className="font-bold text-[#6A9739]">{order.id}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <Package size={18} /> Items
                  </h3>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                    {order.status}
                  </span>
                </div>
                <div className="p-6 space-y-6">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="h-20 w-20 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover mix-blend-multiply"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{item.name}</h4>
                        <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                        <p className="font-bold text-[#6A9739] mt-1">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-right font-bold text-gray-800">
                        ${(item.price * item.qty).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => navigate(`/account/orders/${encodeURIComponent(order.id)}/track`)}
                className="w-full py-4 bg-[#6A9739] text-white rounded-lg font-bold hover:bg-[#5a8230] transition-colors shadow-sm shadow-green-200"
              >
                Track Order Status
              </button>
            </div>

            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-800 mb-4">Order Summary</h3>
                <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>${order.shipping.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${order.discount.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center font-bold text-lg text-gray-900">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-2 flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" /> Shipping
                    Address
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed pl-6">
                    {order.shippingAddress}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-2 flex items-center gap-2">
                    <CreditCard size={16} className="text-gray-400" /> Payment
                    Method
                  </h4>
                  <p className="text-sm text-gray-600 pl-6">
                    {order.paymentMethod}
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-2 flex items-center gap-2">
                    <Calendar size={16} className="text-gray-400" /> Order Date
                  </h4>
                  <p className="text-sm text-gray-600 pl-6">{order.date}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
});

export default OrderDetailPage;
