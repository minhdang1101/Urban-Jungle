import React, { useState, useEffect } from 'react';
import { Package, Eye, Truck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import orderService from '../../services/orderService';
import { LoadingScreen } from '../../App';

const OrderHistoryTab = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await orderService.getMyOrders();
        if (res.success) {
          setOrders(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
      case 'Processing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (loading) return <LoadingScreen />;

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-gray-500">
        <Package size={48} className="mb-4 text-gray-300" />
        <p>You haven't placed any orders yet.</p>
        <button onClick={() => navigate('/shop')} className="mt-4 text-[#6A9739] font-bold hover:underline">
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in zoom-in duration-300">
      <div className="flex justify-between items-center mb-6 pb-4 border-b">
        <h2 className="text-xl font-bold text-gray-800">Order History</h2>
        <span className="text-sm text-gray-500">{orders.length} Orders</span>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id} className="group border border-gray-200 rounded-lg bg-white overflow-hidden hover:shadow-md transition-shadow">

            <div className="flex flex-col sm:flex-row justify-between sm:items-center p-4 bg-gray-50 border-b border-gray-100 gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-white p-2 rounded-full border border-gray-200">
                  <Package size={20} className="text-[#6A9739]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-800">#{order._id.slice(-6).toUpperCase()}</span>
                    <span className="text-xs text-gray-400">• {new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm font-bold text-[#6A9739]">${order.totalPrice.toFixed(2)}</p>
                </div>
              </div>

              <div className={`px-3 py-1 rounded-full text-xs font-bold border w-fit ${getStatusColor(order.status)}`}>
                {order.status}
              </div>
            </div>

            <div className="p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex -space-x-3 overflow-hidden p-1">
                {order.orderItems?.map((item, idx) => (
                  <img
                    key={idx}
                    src={item.image}
                    alt={item.name}
                    className="inline-block h-12 w-12 rounded-full ring-2 ring-white object-cover bg-gray-100"
                  />
                ))}
                {order.orderItems?.length > 3 && (
                  <div className="h-12 w-12 rounded-full ring-2 ring-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                    +{order.orderItems.length - 3}
                  </div>
                )}
              </div>

              <div className="flex w-full sm:w-auto gap-3">
                <button
                  onClick={() => navigate(`/account/orders/${order._id}`)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#6A9739] hover:border-[#6A9739] transition-all"
                >
                  <Eye size={16} /> Details
                </button>
                {order.status !== 'Cancelled' && (
                  <button
                    onClick={() => navigate(`/account/orders/${order._id}/track`)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-[#6A9739] text-white rounded-md text-sm font-medium hover:bg-[#5a8230] transition-colors shadow-sm"
                  >
                    <Truck size={16} /> Track Order
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryTab;