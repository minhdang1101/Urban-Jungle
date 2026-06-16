import React from 'react';
import { Facebook, Instagram, Youtube, X } from 'lucide-react';
import normalImg from '../../assets/img/normal-header.svg';

const Footer = () => {

return (
    <footer className="relative bg-[#ECF4D6] py-12 text-[#1A1A1A] font-sans">
    <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:gap-0">
        <div className="flex items-center gap-3">
            <img
                src={normalImg}
                alt="Urban Jungle Logo" 
                className="w-full object-contain" 
            />
        </div>
        <nav>
            <ul className="mr-[55px] flex flex-wrap justify-center gap-8 text-sm font-medium text-gray-700">
                <li>
                <a href="/" className="transition hover:text-[#658C34] hover:underline">Home</a>
                </li>
                <li>
                <a href="/shop" className="transition hover:text-[#658C34] hover:underline">Shop</a>
                </li>
                <li>
                <a href="/about" className="transition hover:text-[#658C34] hover:underline">About</a>
                </li>
                <li>
                <a href="/contact" className="transition hover:text-[#658C34] hover:underline">Contact</a>
                </li>
            </ul>
        </nav>
        <div className="flex items-center gap-5">
            <a href="#" className="text-gray-800 transition hover:text-[#658C34]">
                <Facebook size={20} strokeWidth={2.5} />
            </a>
            <a href="#" className="text-gray-800 transition hover:text-[#658C34]">
                <Instagram size={20} strokeWidth={2.5} />
            </a>
            <a href="#" className="text-gray-800 transition hover:text-[#658C34]">
                <Youtube size={22} strokeWidth={2.5} />
            </a>
            <a href="#" className="text-gray-800 transition hover:text-[#658C34]">
                <X size={20} strokeWidth={2.5} />
            </a>
            </div>
        </div>

        <div className="my-8 h-px w-full bg-gray-300 opacity-50"></div>
        <div className="text-center text-sm text-gray-500">
            Copyright © 2025 Generic eCommerce
        </div>

    </div>
    </footer>
    );
};

export default Footer;