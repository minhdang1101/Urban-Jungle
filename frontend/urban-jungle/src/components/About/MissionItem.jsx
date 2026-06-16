import { Check } from "lucide-react";
import React from "react";
function MissionItem({ text }) {
  return (
    <div className="flex items-center gap-6">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#8BC34A] flex items-center justify-center shadow-sm">
        <Check className="w-4 h-4 text-white" strokeWidth={3} />
      </div>

      <span className="text-base text-gray-700 font-medium">{text}</span>
    </div>
  );
}
export default MissionItem;