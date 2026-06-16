import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X as CloseIcon, User, ChevronRight, ChevronDown, Circle, Home, Store, Info, Phone } from 'lucide-react';
import normalImg from '../../../assets/img/normal-header.svg';
import { Link, useLocation } from 'react-router-dom';
import CartDrawer from '../../CartDrawer/CartDrawer';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../../../context/CartContext';

const Header = () => {
    const [isOpenCart, setIsOpenCart] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [expandedMenu, setExpandedMenu] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { user } = useAuth();
    const { cartCount, cart, removeFromCart } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleOpenCart = () => {
        setIsOpenCart(true);
        setIsMobileMenuOpen(false);
    }

    const handleCloseCart = () => {
        setIsOpenCart(false);
    }

    const toggleSubMenu = (title) => {
        if (expandedMenu === title) {
            setExpandedMenu(null);
        } else {
            setExpandedMenu(title);
        }
    };

    const menuItems = [
        { title: "Home", path: "/", icon: <Home size={18} /> },
        {
            title: "Shop",
            icon: <Store size={18} />,
            path: "/shop",
        },
        { title: "About Us", path: "/about", icon: <Info size={18} /> },
        { title: "Contact", path: "/contact", icon: <Phone size={18} /> },
    ];

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
                <div className="container relative mx-auto px-6 md:px-12 flex items-center justify-between">
                    <Link to="/" className="w-32 md:w-36 flex-shrink-0 transition-transform hover:scale-105">
                        <img
                            src={normalImg}
                            alt="Urban Jungle Logo"
                            className="w-full object-contain"
                        />
                    </Link>

                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 bg-white/50 px-8 py-2.5 rounded-full backdrop-blur-sm border border-white/40 shadow-sm">
                        {menuItems.map((item, index) => (
                            <div key={index} className="relative group">
                                {item.children ? (
                                    <div className="relative">
                                        <button className="flex items-center gap-1.5 text-gray-700 font-medium hover:text-primary transition-colors text-[15px]">
                                            {item.title}
                                            <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                                        </button>
                                        <div className="absolute top-full left-0 mt-4 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 p-2">
                                            {item.children.map((child, idx) => (
                                                <Link
                                                    key={idx}
                                                    to={child.path}
                                                    className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"

                                                >
                                                    {child.title}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        to={item.path}
                                        className={`text-[15px] font-medium transition-colors ${location.pathname === item.path ? 'text-primary' : 'text-gray-700 hover:text-primary'}`}
                                    >
                                        {item.title}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="hidden items-center gap-3 md:flex">
                        <Link to="/profile">
                            <div className="relative cursor-pointer p-1 hover:bg-gray-100 rounded-full transition-colors group">
                                <img
                                    src={user?.avatar}
                                    alt="Avatar"
                                    className="w-9 h-9 rounded-full object-cover"
                                />
                            </div>
                        </Link>
                        <div
                            onClick={handleOpenCart}
                            className="relative cursor-pointer p-2 hover:bg-gray-100 rounded-full transition-colors group">
                            <ShoppingBag size={20} className="text-gray-700 group-hover:text-primary transition-colors" />
                            <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                                {cartCount}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 md:hidden">
                        <div onClick={handleOpenCart} className="relative cursor-pointer text-gray-800">
                            <ShoppingBag size={22} />
                            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white ring-2 ring-white">
                                {cartCount}
                            </span>
                        </div>

                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="text-gray-800 p-1 hover:text-primary transition-colors"
                        >
                            <Menu size={26} />
                        </button>
                    </div>
                </div>
            </nav>

            <div className={`fixed inset-0 z-50 transition-colors duration-300 ${isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none delay-200'}`}>
                <div
                    className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>

                {/* Drawer */}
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
                        <Link
                            to="/profile"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-4 p-4 bg-lime-50/50 border border-lime-100 rounded-2xl hover:bg-lime-50 transition-colors group"
                        >
                            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm group-hover:border-primary transition-colors">
                                <img
                                    src={user?.avatar}
                                    alt="User"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">My Profile</h3>
                                <p className="text-xs text-gray-500">View account details</p>
                            </div>
                            <ChevronRight size={18} className="text-gray-400 group-hover:text-primary transition-colors" />
                        </Link>

                        <div className="space-y-1">
                            {menuItems.map((item, index) => (
                                <div key={index}>
                                    {item.children ? (
                                        <div className="rounded-xl overflow-hidden transition-all duration-300">
                                            <button
                                                onClick={() => toggleSubMenu(item.title)}
                                                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${expandedMenu === item.title ? 'bg-primary/5 text-primary font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className={expandedMenu === item.title ? 'text-primary' : 'text-gray-400'}>{item.icon}</span>
                                                    <span className="text-[16px]">{item.title}</span>
                                                </div>
                                                <ChevronDown size={18} className={`transition-transform duration-300 ${expandedMenu === item.title ? 'rotate-180 text-primary' : 'text-gray-400'}`} />
                                            </button>

                                            <div className={`grid transition-all duration-300 ease-in-out ${expandedMenu === item.title ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                                <div className="overflow-hidden bg-gray-50/50 rounded-b-xl border-t border-gray-100">
                                                    {item.children.map((subItem, subIndex) => (
                                                        <Link
                                                            key={subIndex}
                                                            to={subItem.path}
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                            className="flex items-center gap-3 py-3 px-12 text-gray-600 hover:text-primary hover:bg-white transition-colors border-l-2 border-transparent hover:border-primary"
                                                        >
                                                            <span className="text-[14px] font-medium">{subItem.title}</span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <Link
                                            to={item.path}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center gap-3 p-4 rounded-xl text-gray-700 hover:bg-primary/5 hover:text-primary transition-all group"
                                        >
                                            <span className="text-gray-400 group-hover:text-primary transition-colors">{item.icon}</span>
                                            <span className="text-[16px] font-medium">{item.title}</span>
                                        </Link>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50">
                        <button onClick={() => setIsMobileMenuOpen(false)} className="w-full py-3 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-colors">
                            Close Menu
                        </button>
                    </div>
                </div>
            </div>


            <CartDrawer isOpen={isOpenCart} onClose={handleCloseCart} />
        </>
    );
}

export default Header;