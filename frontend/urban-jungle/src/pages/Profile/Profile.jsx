import React, { useState } from "react";
import {
  Camera,
  Save,
  MapPin,
  User,
  Lock,
  Package,
  LogOut,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import ProfileTab from "../../components/Profile/ProfileTab";
import PasswordTab from "../../components/Profile/PasswordTab";
import AddressTab from "../../components/Profile/AddressTab";
import OrderHistoryTab from "../../components/Profile/OrderHistoryTab";
import SidebarItem from "../../components/SidebarLayout/SidebarItem";
import Header from "../../components/Header/HeaderShop/Header";
import Footer from "../../components/Footer/Footer";
import { useAuth } from "../../context/AuthContext";
import { LoadingScreen } from '../../App';
import { useEffect } from "react";
import { Link } from "react-router-dom";


const EditProfile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const { cart } = location.state || { cart: [], cartTotal: 0 };
  const setCart = useState([]);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const currentUser = React.useMemo(() => ({
    name: user?.full_name,
    email: user?.email,
    role: user?.role || "Member",
    avatar: user?.avatar && user.avatar.trim() !== ""
      ? user.avatar
      : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200",
    phone: user?.phone || "",
    addresses: user?.addresses || [],
    city: user?.city || "",
    country: user?.country || "",
    bio: user?.bio || "",
    provider: user?.provider || "local"
  }), [user]);

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };



  useEffect(() => {
    if (user) {
      setLoading(false);
    }
  }, [user]);

  if (loading) {
    return (
      <LoadingScreen />
    )
  }

  if (error || !user) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-6 bg-gray-50">
        <div className="text-xl text-gray-800 font-bold">{error || "Product not found"}</div>
        <p className="text-gray-500 max-w-md text-center">We couldn't find the plant you're looking for. It might have been moved or doesn't exist.</p>
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-8 py-3 bg-[#6A9739] text-white rounded-full hover:bg-[#5a8230] transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl font-bold"
        >
          <ArrowLeft size={20} />
          Go Back to Shop
        </button>
      </div>
    );
  }
  console.log(user.avatar);
  return (
    <>
      <Header
        cartCount={cart.length}
        cart={cart}
        removeFromCart={removeFromCart}
      />
      <div className="font-sans min-h-screen bg-gray-50 py-[120px] px-4">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold text-[#1A1A1A] mb-8">My Account</h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
                <div className="p-6 border-b border-gray-100 flex items-center gap-4">
                  <img
                    src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200"}
                    alt="User"
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-12 h-12 rounded-full object-cover shrink-0 aspect-square ring-2 ring-gray-100"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">
                      {user.full_name}
                    </h3>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>

                <nav className="p-3 space-y-1">
                  <SidebarItem
                    icon={User}
                    label="Account Details"
                    isActive={activeTab === "profile"}
                    onClick={() => setActiveTab("profile")}
                  />
                  <SidebarItem
                    id="orders"
                    icon={Package}
                    label="Order History"
                    isActive={activeTab === "orders"}
                    onClick={() => setActiveTab("orders")}
                  />
                  <SidebarItem
                    id="address"
                    icon={MapPin}
                    label="Address Book"
                    isActive={activeTab === "address"}
                    onClick={() => setActiveTab("address")}
                  />
                  <SidebarItem
                    id="password"
                    icon={Lock}
                    label="Change Password"
                    isActive={activeTab === "password"}
                    onClick={() => setActiveTab("password")}
                  />


                  <div className="pt-4 mt-4 border-t border-gray-100">
                    <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                      <LogOut size={18} /> Log Out
                    </button>
                  </div>
                </nav>
              </div>
            </div>

            {/* --- CỘT PHẢI: NỘI DUNG CHÍNH --- */}
            <div className="lg:col-span-9">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-10 min-h-[500px]">
                {activeTab === "profile" && <ProfileTab currentUser={currentUser} />}
                {activeTab === "orders" && <OrderHistoryTab currentUser={currentUser} />}
                {activeTab === "address" && <AddressTab currentUser={currentUser} />}
                {activeTab === "password" && <PasswordTab currentUser={currentUser} />}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default EditProfile;
