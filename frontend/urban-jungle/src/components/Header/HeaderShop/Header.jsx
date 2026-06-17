import React, { useEffect, useState } from 'react';
import { ChevronRight, Home, Info, Menu, Phone, ShoppingBag, Store, User, X as CloseIcon } from 'lucide-react';
import normalImg from '../../../assets/img/normal-header.svg';
import { Link, useLocation } from 'react-router-dom';
import CartDrawer from '../../CartDrawer/CartDrawer';
import { useAuth } from '../../../context/AuthContext';
import { useCart } from '../../../context/CartContext';

const Header = () => {
    const [isOpenCart, setIsOpenCart] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { user } = useAuth();
    const { cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { title: 'Home', path: '/', icon: <Home size={16} /> },
        { title: 'Shop', path: '/shop', icon: <Store size={16} /> },
        { title: 'About Us', path: '/about', icon: <Info size={16} /> },
        { title: 'Contact', path: '/contact', icon: <Phone size={16} /> },
    ];

    const userLabel = user?.full_name || user?.email || 'Guest account';
    const userInitial = userLabel.trim().charAt(0).toUpperCase();

    const renderAvatar = (sizeClass = 'h-10 w-10') => {
        if (user?.avatar) {
            return (
                <img
                    src={user.avatar}
                    alt={userLabel}
                    className={`${sizeClass} rounded-full object-cover`}
                />
            );
        }

        return (
            <div className={`${sizeClass} rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-sm font-bold text-white`}>
                {user ? userInitial : <User size={18} />}
            </div>
        );
    };

    return (
        <>
            <nav className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/92 py-4 shadow-md backdrop-blur-xl' : 'bg-transparent py-6'}`}>
                <div className="container relative mx-auto flex items-center justify-between px-6 md:px-12">
                    <Link to="/" className="w-32 flex-shrink-0 transition-transform hover:scale-105 md:w-36">
                        <img
                            src={normalImg}
                            alt="Urban Jungle Logo"
                            className="w-full object-contain"
                        />
                    </Link>

                    <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/70 bg-white/75 px-3 py-2 shadow-sm backdrop-blur-sm md:flex">
                        {menuItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-medium transition-all ${location.pathname === item.path
                                    ? 'bg-primary text-white shadow-md shadow-lime-200'
                                    : 'text-gray-700 hover:bg-white hover:text-primary'
                                    }`}
                            >
                                {item.icon}
                                {item.title}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden items-center gap-3 md:flex">
                        <Link
                            to="/profile"
                            className="flex items-center gap-3 rounded-full border border-white/70 bg-white/80 px-3 py-1.5 shadow-sm backdrop-blur-sm transition hover:bg-white"
                        >
                            {renderAvatar()}
                            <div className="max-w-[140px]">
                                <p className="truncate text-sm font-semibold text-gray-800">{userLabel}</p>
                                <p className="text-xs text-gray-500">{user ? 'Manage profile' : 'Sign in to continue'}</p>
                            </div>
                            <ChevronRight size={16} className="text-gray-400" />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setIsOpenCart(true)}
                            className="relative flex items-center gap-3 rounded-full border border-white/70 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm transition hover:bg-white"
                        >
                            <div className="relative">
                                <ShoppingBag size={20} className="text-gray-700" />
                                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white ring-2 ring-white">
                                    {cartCount}
                                </span>
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-semibold text-gray-800">Cart</p>
                                <p className="text-xs text-gray-500">{cartCount} item{cartCount === 1 ? '' : 's'}</p>
                            </div>
                        </button>
                    </div>

                    <div className="flex items-center gap-4 md:hidden">
                        <button type="button" onClick={() => setIsOpenCart(true)} className="relative text-gray-800">
                            <ShoppingBag size={22} />
                            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white ring-2 ring-white">
                                {cartCount}
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-1 text-gray-800 transition-colors hover:text-primary"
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

                <div className={`absolute right-0 top-0 bottom-0 flex w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-6">
                        <span className="text-xl font-bold text-gray-800">Menu</span>
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="rounded-full border border-gray-200 bg-white p-2 text-gray-500 shadow-sm transition hover:bg-gray-100 hover:text-red-500"
                        >
                            <CloseIcon size={20} />
                        </button>
                    </div>

                    <div className="flex-1 space-y-6 overflow-y-auto p-6">
                        <Link
                            to="/profile"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="group flex items-center gap-4 rounded-2xl border border-lime-100 bg-lime-50/60 p-4 transition-colors hover:bg-lime-50"
                        >
                            <div className="overflow-hidden rounded-full border-2 border-white shadow-sm transition-colors group-hover:border-primary">
                                {renderAvatar('h-12 w-12')}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 transition-colors group-hover:text-primary">{userLabel}</h3>
                                <p className="text-xs text-gray-500">{user ? 'View account details' : 'Sign in or update details'}</p>
                            </div>
                            <ChevronRight size={18} className="text-gray-400 transition-colors group-hover:text-primary" />
                        </Link>

                        <div className="space-y-2">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`flex items-center gap-3 rounded-xl p-4 transition-all ${location.pathname === item.path
                                        ? 'bg-primary/10 text-primary'
                                        : 'text-gray-700 hover:bg-primary/5 hover:text-primary'
                                        }`}
                                >
                                    <span className={location.pathname === item.path ? 'text-primary' : 'text-gray-400'}>{item.icon}</span>
                                    <span className="text-[16px] font-medium">{item.title}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-gray-100 bg-gray-50 p-6">
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="w-full rounded-xl bg-gray-200 py-3 font-bold text-gray-700 transition-colors hover:bg-gray-300"
                        >
                            Close Menu
                        </button>
                    </div>
                </div>
            </div>

            <CartDrawer isOpen={isOpenCart} onClose={() => setIsOpenCart(false)} />
        </>
    );
};

export default Header;
