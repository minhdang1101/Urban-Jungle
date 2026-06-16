import React, { useState } from "react";
import {
  ArrowLeft,
  Check,
  Truck,
  Package,
  MapPin,
  Star,
  ShieldCheck,
  ShoppingBag,
  Phone
} from "lucide-react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Header from "../../components/Header/HeaderShop/Header";
import Footer from "../../components/Footer/Footer";

const OrderTrackingPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const { cart = [] } = location.state || {};
  const [localCart, setLocalCart] = useState(cart);
  const removeFromCart = (id) => {
    setLocalCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const steps = [
    {
      title: "Order Placed",
      date: "10:30 AM, 21/10",
      description: "Order #ORD-7782 has been placed.",
      isCompleted: true,
      icon: Package,
    },
    {
      title: "Processing",
      date: "09:00 AM, 22/10",
      description: "Seller is preparing your package.",
      isCompleted: true,
      icon: Package,
    },
    {
      title: "Shipped",
      date: "02:15 PM, 23/10",
      description: "Handed over to GHTK Express.",
      isCompleted: true,
      icon: Truck,
    },
    {
      title: "Out for Delivery",
      date: "08:30 AM, Today",
      description: "Shipper is heading to your location.",
      isCompleted: true,
      isCurrent: true,
      icon: Truck,
    },
    {
      title: "Delivered",
      date: "Estimated 04:00 PM",
      description: "Receiver: Minh Dang",
      isCompleted: false,
      icon: MapPin,
    },
  ];

  const orderItems = [
    {
      id: 1,
      name: "Barberton Daisy",
      sku: "SKU: 1995751877966",
      price: 119.0,
      quantity: 2,
      image:
        "https://fiorello.qodeinteractive.com/wp-content/uploads/2018/04/shop-14-img.jpg",
    },
    {
      id: 2,
      name: "Aluminum Plant",
      sku: "SKU: 1995751877967",
      price: 139.0,
      quantity: 1,
      image:
        "https://fiorello.qodeinteractive.com/wp-content/uploads/2018/04/shop-13-img.jpg",
    },
  ];

  const subTotal = orderItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shippingFee = 16.0;
  const total = subTotal + shippingFee;

  return (
    <>
      <Header
        cartCount={localCart.length}
        cart={localCart}
        removeFromCart={removeFromCart}
      />

      <div className="min-h-screen bg-gray-50 py-[120px] px-4 font-sans">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate(-1)}
              className="p-2 bg-white border border-gray-200 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-[#1A1A1A]">
                Tracking Order
              </h1>
              <p className="text-sm text-gray-500">
                ID:{" "}
                <span className="font-bold text-[#6A9739]">
                  #{id?.replace("#", "")}
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h3 className="font-bold text-lg mb-6 text-gray-800 flex items-center gap-2">
                  <Truck size={20} className="text-[#6A9739]" /> Order Status
                </h3>
                <div className="relative pl-4">
                  {steps.map((step, index) => (
                    <div key={index} className="relative pl-12 pb-10 last:pb-0">
                      {index !== steps.length - 1 && (
                        <div
                          className={`absolute left-[19px] top-8 w-[2px] h-full ${step.isCompleted ? "bg-[#6A9739]" : "bg-gray-200"
                            }`}
                        />
                      )}
                      <div
                        className={`absolute left-0 top-0 w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 bg-white
                            ${step.isCompleted || step.isCurrent
                            ? "border-[#6A9739] text-[#6A9739]"
                            : "border-gray-200 text-gray-300"
                          }
                            ${step.isCurrent ? "ring-4 ring-green-50" : ""}
                        `}
                      >
                        {step.isCompleted ? (
                          <Check size={18} strokeWidth={3} />
                        ) : (
                          <step.icon size={18} />
                        )}
                      </div>
                      <div>
                        <h4
                          className={`font-bold ${step.isCompleted || step.isCurrent
                            ? "text-gray-800"
                            : "text-gray-400"
                            }`}
                        >
                          {step.title}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                          {step.description}
                        </p>
                        <span className="text-xs font-medium text-gray-400 mt-1 block">
                          {step.date}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <h3 className="font-bold text-lg mb-6 text-gray-800 flex items-center gap-2">
                  <ShoppingBag className="text-[#6A9739]" size={20} /> Order
                  Items ({orderItems.length})
                </h3>

                <div className="divide-y divide-gray-100">
                  {orderItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 py-4 first:pt-0"
                    >
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-sm">
                          {item.name}
                        </h4>
                        <p className="text-xs text-gray-400 mt-1">{item.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-800">
                          ${item.price.toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dashed border-gray-200 mt-4 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>
                    <span>${subTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Shipping Fee</span>
                    <span>${shippingFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-800 text-lg pt-2">
                    <span>Total</span>
                    <span className="text-[#6A9739]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-[#6A9739] p-4 text-white flex justify-between items-center">
                  <h3 className="font-bold flex items-center gap-2">
                    <Truck size={18} /> Shipper Info
                  </h3>
                  <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-medium">
                    On Delivery
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-start gap-4">

                    <div className="relative">
                      <img
                        src="https://randomuser.me/api/portraits/men/85.jpg"
                        alt="Shipper"
                        className="w-14 h-14 rounded-full object-cover border-4 border-gray-50 shadow-sm"
                      />

                      <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-0.5 rounded-full border-2 border-white">
                        <ShieldCheck size={10} />
                      </div>
                    </div>

                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-base">
                        Tran Van Tai
                      </h4>
                      <p className="text-xs text-gray-400 mb-2">
                        ID: #GHTK-992
                      </p>
                      <div className="inline-flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                        <div className="bg-[#6A9739] p-1 rounded-full">
                          <Phone size={10} className="text-white" />
                        </div>
                        <span className="text-sm font-bold text-gray-700">
                          0905 *** 888
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400 italic text-center">
                    "Shipper sẽ liên hệ trước khi giao hàng."
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1 overflow-hidden h-64 relative group cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Live Map"
                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="bg-[#6A9739] p-2 rounded-full border-4 border-white shadow-lg animate-bounce">
                    <Truck size={24} className="text-white" />
                  </div>
                  <div className="bg-white px-3 py-1 rounded-full shadow-md text-xs font-bold mt-1 text-gray-700 whitespace-nowrap">
                    2.5 km away
                  </div>
                </div>

                <div className="absolute bottom-4 right-4">
                  <button className="bg-white p-2 rounded shadow text-gray-600 hover:text-[#6A9739]">
                    <MapPin size={20} />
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

export default OrderTrackingPage;
