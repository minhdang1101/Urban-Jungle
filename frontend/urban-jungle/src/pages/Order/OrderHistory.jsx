import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  User,
  ShoppingBag,
  Heart,
  LogOut,
  MapPin,
  Truck,
  Eye,
  Search,
} from "lucide-react";
import SidebarItem from "../../components/SidebarLayout/SidebarItem";
import Header from "../../components/Header/HeaderShop/Header";
import Footer from "../../components/Footer/Footer";

const OrderHistoryPage = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));
  const orders = [
    {
      id: "ORD-7782",
      date: "Oct 21, 2025",
      total: 135.0,
      items: 3,
      status: "Delivering",
      paymentMethod: "COD",
    },
    {
      id: "ORD-7781",
      date: "Oct 15, 2025",
      total: 45.0,
      items: 1,
      status: "Delivered",
      paymentMethod: "VNPay",
    },
    {
      id: "ORD-7780",
      date: "Sep 28, 2025",
      total: 250.5,
      items: 5,
      status: "Cancelled",
      paymentMethod: "COD",
    },
    {
      id: "ORD-7779",
      date: "Sep 20, 2025",
      total: 19.0,
      items: 1,
      status: "Processing",
      paymentMethod: "Momo",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Processing":
        return "bg-blue-100 text-blue-700";
      case "Delivering":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white min-h-screen font-roboto flex flex-col">
      <Header
        cartCount={cart.length}
        cart={cart}
        removeFromCart={removeFromCart}
      />

      <div className="flex-1 bg-gray-50 py-10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-sm text-gray-500 mb-6">
            Home / My Account /{" "}
            <span className="text-gray-800 font-bold">Order History</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                <div className="p-6 border-b border-gray-100 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                    <img
                      src="https://randomuser.me/api/portraits/men/32.jpg"
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Minh Dang</h3>
                    <p className="text-xs text-gray-500">
                      minhdang@example.com
                    </p>
                  </div>
                </div>

                <nav className="p-4 space-y-1">
                  <SidebarItem
                    to="/profile"
                    icon={User}
                    label="Account Details"
                  />
                  <SidebarItem
                    to="/account/orders"
                    icon={ShoppingBag}
                    label="Order History"
                  />
                  <SidebarItem
                    to="/account/address"
                    icon={MapPin}
                    label="Address"
                  />
                  <SidebarItem
                    to="/account/wishlist"
                    icon={Heart}
                    label="Wishlist"
                  />

                  <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors mt-4">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                  </button>
                </nav>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h2 className="text-xl font-bold text-[#1A1A1A]">
                    Order History
                  </h2>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search order ID..."
                      className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#6A9739] w-full sm:w-64"
                    />
                    <Search
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold tracking-wider">
                        <th className="p-4 rounded-tl-lg">Order ID</th>
                        <th className="p-4">Date</th>
                        <th className="p-4">Total</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 rounded-tr-lg text-right">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.map((order) => (
                        <tr
                          key={order.id}
                          className="hover:bg-gray-50 transition-colors group"
                        >
                          <td className="p-4">
                            <span className="font-bold text-gray-800">
                              #{order.id.replace("ORD-", "")}
                            </span>
                            <div className="text-xs text-gray-400 mt-0.5 md:hidden">
                              {order.items} items
                            </div>
                          </td>
                          <td className="p-4 text-gray-600 text-sm">
                            {order.date}
                          </td>
                          <td className="p-4">
                            <div className="font-medium text-gray-800">
                              ${order.total.toFixed(2)}
                            </div>
                            <div className="text-xs text-gray-400">
                              {order.items} items
                            </div>
                          </td>
                          <td className="p-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${getStatusColor(
                                order.status
                              )}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {["Delivering", "Shipped"].includes(
                                order.status
                              ) && (
                                  <button
                                    onClick={() =>
                                      navigate(
                                        `/account/orders/${order.id}/track`
                                      )
                                    }
                                    className="hidden sm:flex items-center gap-1 text-xs font-bold text-[#6A9739] border border-[#6A9739] px-3 py-1.5 rounded-full hover:bg-[#6A9739] hover:text-white transition-all"
                                  >
                                    <Truck size={14} /> Track
                                  </button>
                                )}

                              <button
                                onClick={() =>
                                  navigate(`/account/orders/${order.id}`)
                                }
                                className="p-2 text-gray-400 hover:text-[#6A9739] hover:bg-green-50 rounded-full transition-colors"
                                title="View Details"
                              >
                                <Eye size={20} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {orders.length === 0 && (
                    <div className="text-center py-16">
                      <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShoppingBag size={24} className="text-gray-400" />
                      </div>
                      <h3 className="text-gray-800 font-bold mb-1">
                        No orders yet
                      </h3>
                      <p className="text-gray-500 text-sm mb-4">
                        Go to shop and place your first order.
                      </p>
                      <button
                        onClick={() => navigate("/shop")}
                        className="text-[#6A9739] font-bold hover:underline"
                      >
                        Start Shopping
                      </button>
                    </div>
                  )}
                </div>

                {orders.length > 0 && (
                  <div className="flex justify-end mt-6 pt-6 border-t border-gray-100">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 border rounded text-gray-400 text-sm disabled:opacity-50">
                        Prev
                      </button>
                      <button className="px-3 py-1 bg-[#6A9739] text-white rounded text-sm">
                        1
                      </button>
                      <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-50 text-sm">
                        2
                      </button>
                      <button className="px-3 py-1 border rounded text-gray-600 hover:bg-gray-50 text-sm">
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderHistoryPage;
