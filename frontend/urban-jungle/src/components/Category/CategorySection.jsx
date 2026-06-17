import React, { useRef } from 'react';
import { ArrowLeft, Leaf } from 'lucide-react';
import ProductCard from '../Card/ProductCard';

const CategorySection = ({ category, products }) => {
  const scrollRef = useRef(null);

  const handleScrollToStart = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  };

  return (
    <section className="relative mb-12">
      <div className="mb-6 flex items-center justify-between gap-4 px-1">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-lime-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            <Leaf size={13} />
            Collection
          </div>
          <h2 className="mt-3 text-2xl font-bold text-dark">{category}</h2>
          <p className="mt-1 text-sm text-gray-500">{products.length} product{products.length === 1 ? '' : 's'} in this category</p>
        </div>

        <button
          type="button"
          onClick={handleScrollToStart}
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-secondary transition hover:bg-gray-50"
        >
          <ArrowLeft size={16} />
          Back to start
        </button>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          scrollBehavior: 'smooth',
        }}
      >
        {products.map((product) => (
          <div key={product._id} className="w-[19.5rem] flex-shrink-0">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default CategorySection;
