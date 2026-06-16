import React from "react";
const SidebarItem = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 
      ${
        isActive
          ? "bg-[#6A9739] text-white shadow-md shadow-green-200"
          : "text-gray-600 hover:bg-gray-50 hover:text-[#6A9739]"
      }`}
  >
    <Icon size={18} />
    {label}
  </button>
);

export default SidebarItem;
