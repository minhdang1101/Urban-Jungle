import React from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const MenuItem = ({ to, text, subItems }) => {
  return (
    <div className="group relative h-full flex items-center">
      <NavLink
        to={to}
        className={({ isActive }) =>
          `relative flex items-center gap-1.5 px-4 py-3 text-[15px] font-medium transition-all duration-300 ease-in-out rounded-lg
           hover:bg-green-50/50 hover:text-[#46A358]
           ${isActive ? "text-[#46A358]" : "text-gray-600"}`
        }
      >
        <span>{text}</span>
        {subItems && (
          <ChevronDown
            size={16}
            className="transition-transform duration-300 group-hover:rotate-180 opacity-70 group-hover:opacity-100"
          />
        )}

        <span
          className={({ isActive }) =>
            `absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] bg-[#46A358] rounded-t-full transition-all duration-300
            ${
              isActive
                ? "w-1/2 opacity-100"
                : "w-0 opacity-0 group-hover:w-1/3 group-hover:opacity-50"
            }`
          }
        />
      </NavLink>

      {subItems && (
        <div
          className="absolute top-full left-0 pt-4 w-56 opacity-0 invisible 
                        group-hover:opacity-100 group-hover:visible 
                        transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] 
                        transform translate-y-2 group-hover:translate-y-0 z-50"
        >
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden ring-1 ring-black/5">
            <ul className="py-2 flex flex-col gap-1">
              {subItems.map((item, index) => (
                <li key={index} className="px-2">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm transition-all duration-200
                       ${
                         isActive
                           ? "bg-green-50 text-[#46A358] font-semibold"
                           : "text-gray-500 hover:text-[#46A358] hover:bg-gray-50 hover:pl-5"
                       }`
                    }
                  >
                    {item.text}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuItem;
