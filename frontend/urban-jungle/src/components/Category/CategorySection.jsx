import React, { useRef } from 'react';
import ProductCard from '../Card/ProductCard';
import { ChevronLeft } from 'lucide-react';

const CategorySection = ({ category, products, addToCart }) => {
  const scrollRef = useRef(null);

  const handleScrollToStart = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  };

  return (
    <div className="mb-10 relative">
      <div className="flex items-center justify-between mb-6 px-2 py-8">
        <h2 className="text-2xl font-bold">{category}</h2>
        <button
          onClick={handleScrollToStart}
          className="flex items-center gap-2 text-sm text-[#8BC34A] hover:text-[#7cb342] font-semibold transition-colors cursor-pointer border px-3 py-1 rounded-full hover:bg-gray-50"
        >
          <ChevronLeft size={16} />
          Back to Start
        </button>
      </div>
      <div
        ref={scrollRef}
        className="flex overflow-x-auto scrollbar-hide space-x-6 pb-4 relative"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          scrollBehavior: 'smooth'
        }}
      >
        {products.map((product) => (
          <div key={product._id} className="flex-shrink-0 w-80">
            <ProductCard product={product} addToCart={addToCart} />
          </div>
        ))}
      </div>
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default CategorySection;