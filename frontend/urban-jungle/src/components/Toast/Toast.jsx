import React, { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';

const Toast = ({ message, onClose, duration = 2000 }) => {
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleClose = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      onClose();
    }, 400);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, message]);

  return (
    <div 
      className={`fixed top-24 right-5 z-50 
        ${isFadingOut ? 'animate-slide-out' : 'animate-slide-in'}
      `}
    >
      <div className="flex items-center w-full max-w-xs p-4 space-x-4 text-gray-500 bg-white rounded-lg shadow-2xl border-l-4 border-[#8eb837]">
        <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 text-[#8eb837] bg-lime-100 rounded-lg">
          <CheckCircle size={20} />
        </div>

        <div className="flex-1 text-sm font-normal text-gray-800">
          <div className="font-bold text-base mb-1">Success</div>
          <div className="text-gray-500 truncate">{message}</div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(120%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(120%); opacity: 0; }
        }
        .animate-slide-in {
          animation: slideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .animate-slide-out {
          animation: slideOut 0.4s ease-in forwards;
        }
      `}</style>
    </div>
  );
};

export default Toast;