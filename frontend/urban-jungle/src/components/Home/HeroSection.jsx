import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Header from '../../Header/HeaderHome/Header'; // Chỉnh lại đường dẫn import cho đúng
import backgroundImage from '../../../assets/img/background-img.jpg'; // Chỉnh lại đường dẫn ảnh

const HeroSection = () => {
  // Mang state logic sang đây vì menu mobile thuộc phạm vi hiển thị của Hero/Header
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* 1. Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Urban Jungle Background"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* 2. Header Component */}
      <Header />
      
      {/* 3. Mobile Menu Button */}
      <button className="absolute right-6 top-6 z-50 text-white md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
      </button>

      {/* 4. Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-black/90 text-white md:hidden space-y-8">
            <a href="/" className="text-2xl font-bold">Home</a>
            <a href="#" className="text-2xl font-bold">Shop</a>
            <a href="/about" className="text-2xl font-bold">About</a>
            <a href="#" className="text-2xl font-bold">Contact</a>
        </div>
      )}

      {/* 5. Main Text Content (Title & Button) */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center text-white pb-32">
        <p className="mb-4 text-xs font-bold tracking-[0.2em] uppercase text-gray-200">
          Welcome to Urban Jungle Co.
        </p>
        <h1 className="mb-8 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Discover the Beauty of <br className="hidden md:block" />
          Nature at Your Fingertips
        </h1>
        <button className="rounded-full bg-[#8BC34A] px-8 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#7cb342] hover:scale-105 shadow-lg">
          Shop Now
        </button>
      </div>
    
    </div>
  );
};

export default HeroSection;