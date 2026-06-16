import React, { useState } from 'react';
import { Menu, X, Home, User, Settings, LogOut } from 'lucide-react';
import MenuItem from '../MenuItem/Menu';

const SidebarLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="rounded-full hover:bg-gray-200 transition-colors"
        >
          <Menu size={24} className="text-gray-700" />
        </button>
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside 
        className={`
          fixed top-0 right-0 z-50 h-full w-80 bg-white text-black shadow-2xl transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <span className="text-lg font-bold">Menu</span>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-full hover:bg-gray-700"
          >
            <X size={20} />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          
          <MenuItem to="/" text="Home" />
          <MenuItem to="/about" text="About" />
          <MenuItem to="/contact" text="Contact" />
          {/* <MenuItem to="/orders-history" text="Order History" /> */}
          <MenuItem to="/shop" text="Shop" subItems={[
            { to: "/shop/houseplants", text: "Houseplants" },
            { to: "/shop/outdoor-plants", text: "Outdoor Plants" },
            { to: "/shop/succulents", text: "Succulents" },
            { to: "/shop/desert-bloom", text: "Desert Bloom" }
          ]} />
          
          
          <div className="pt-4 mt-4 border-t border-gray-700">
            <MenuItem to="/logout" text="Log out" />
          </div>

        </nav>
      </aside>
    </div>
  );
};

export default SidebarLayout;