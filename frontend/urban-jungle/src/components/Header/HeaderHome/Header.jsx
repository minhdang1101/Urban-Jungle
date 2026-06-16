import React, { useState } from 'react';
import { ShoppingBag, Facebook, Instagram, Youtube, X, Menu, X as CloseIcon, Home, Store, Info, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import headerImg from '../../../assets/img/header-logo.svg';
import { useAuth } from '../../../context/AuthContext';


const Header = () => {
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const menuItems = [
        { title: "Home", path: "/", icon: <Home size={18} /> },
        {
            title: "Shop",
            path: "/shop",
            icon: <Store size={18} />,
        },
        { title: "About Us", path: "/about", icon: <Info size={18} /> },
        { title: "Contact", path: "/contact", icon: <Phone size={18} /> },
    ];

    // Filter menu items for About header specific logic (hide Shop if no user)
    const filteredMenuItems = menuItems.filter(item => item.title !== "Shop" || user);

    return (
        <nav className="relative z-20 flex items-center justify-between px-6 py-6 text-white md:px-12">
            <div className="w-32 md:w-40 flex-shrink-0">
                <img
                    src={headerImg}
                    alt="Urban Jungle Logo"
                    className="w-full object-contain"
                />
            </div>

            {/* Desktop Center Menu - Pill Shape */}
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 bg-black/20 px-8 py-2.5 rounded-full backdrop-blur-sm border border-white/20 shadow-sm">
                {filteredMenuItems.map((item, index) => (
                    <Link
                        key={index}
                        to={item.path}
                        className="flex items-center gap-2 text-[15px] font-medium transition-colors text-white/90 hover:text-lime-400"
                    >
                        {item.title}
                    </Link>
                ))}
            </div>

            <div className="hidden items-center gap-4 md:flex">
                {user ? (
                    <div className="relative group">
                        <Link to="/profile" className="block">
                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white hover:border-lime-400 transition-colors">
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.full_name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                                        <span className="text-sm font-bold">{user.full_name?.charAt(0)}</span>
                                    </div>
                                )}
                            </div>
                        </Link>

                        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 text-gray-800">
                            <div className="px-4 py-3 border-b border-gray-100">
                                <p className="text-sm font-bold truncate">{user.full_name}</p>
                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                            </div>
                            <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-lime-50 hover:text-lime-600 transition-colors">
                                My Profile
                            </Link>
                            <button
                                onClick={logout}
                                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <Link to="/signup" className="hover:text-lime-400 transition">Sign Up</Link>
                        <span className="text-white">|</span>
                        <Link to="/login" className="hover:text-lime-400 transition">Sign In</Link>
                    </>
                )}
            </div>

            {/* Mobile Menu Button */}
            <button
                className="md:hidden text-white hover:text-lime-400 transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
            >
                <Menu size={28} />
            </button>

            {/* Mobile Drawer */}
            <div className={`fixed inset-0 z-50 transition-colors duration-300 ${isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none delay-200'}`}>
                <div
                    className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>

                <div className={`absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/50">
                        <span className="text-xl font-bold text-gray-800">Menu</span>
                        <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="p-2 bg-white rounded-full hover:bg-gray-100 border border-gray-200 transition shadow-sm text-gray-500 hover:text-red-500"
                        >
                            <CloseIcon size={20} />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {user && (
                            <Link
                                to="/profile"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="flex items-center gap-4 p-4 bg-lime-50/50 border border-lime-100 rounded-2xl hover:bg-lime-50 transition-colors group"
                            >
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm group-hover:border-[#46DB07] transition-colors">
                                    {user.avatar ? (
                                        <img
                                            src={user.avatar}
                                            alt={user.full_name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                                            <span className="text-sm font-bold">{user.full_name?.charAt(0)}</span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900 group-hover:text-[#46DB07] transition-colors">My Profile</h3>
                                    <p className="text-xs text-gray-500">{user.email}</p>
                                </div>
                            </Link>
                        )}

                        <div className="space-y-1">
                            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-4 rounded-xl text-gray-700 hover:bg-lime-50 hover:text-[#46DB07] transition-all font-medium">
                                Home
                            </Link>
                            {user && (
                                <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-4 rounded-xl text-gray-700 hover:bg-lime-50 hover:text-[#46DB07] transition-all font-medium">
                                    Shop
                                </Link>
                            )}
                            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-4 rounded-xl text-gray-700 hover:bg-lime-50 hover:text-[#46DB07] transition-all font-medium">
                                About Us
                            </Link>
                            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-4 rounded-xl text-gray-700 hover:bg-lime-50 hover:text-[#46DB07] transition-all font-medium">
                                Contact
                            </Link>
                        </div>
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50">
                        {user ? (
                            <button
                                onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                                className="w-full py-3 bg-red-50 text-red-500 font-bold rounded-xl hover:bg-red-100 transition-colors"
                            >
                                Logout
                            </button>
                        ) : (
                            <div className="grid grid-cols-2 gap-3">
                                <Link to="/login" className="py-3 text-center bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors">
                                    Sign In
                                </Link>
                                <Link to="/signup" className="py-3 text-center bg-[#46DB07] text-white font-bold rounded-xl hover:bg-[#3bc206] transition-colors">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Header