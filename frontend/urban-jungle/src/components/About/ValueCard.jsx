import { Package } from 'lucide-react';

function ValueCard({ title, desc }) {
  return (
    <div className="flex flex-col gap-4 items-start p-6 rounded-xl bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-gray-50 h-full">
      <div className="flex-shrink-0 w-14 h-14 bg-[#ECF4D6] rounded-full flex items-center justify-center text-[#1A1A1A] transition-colors group-hover:bg-[#8BC34A] group-hover:text-white">
        <Package size={24} strokeWidth={1.5} />
      </div>

      <div className="pt-1">
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{title}</h3>
        <p className="text-gray-600 text-[15px] leading-relaxed text-left">
          {desc}
        </p>
      </div>
    </div>
  );
}
export default ValueCard;