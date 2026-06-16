import React, { useState, useEffect } from 'react';
import productService from '../../services/productService';

const ProductFilter = ({ activeCategory, onCategoryChange, maxPrice, onPriceChange }) => {
  const [categories, setCategories] = useState([
    { id: 'all', name: 'All Categories', count: 0 }
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await productService.getCategories();
        if (result && result.data) {
          const fetchedCategories = result.data;

          // Calculate total count
          const totalCount = fetchedCategories.reduce((sum, cat) => sum + cat.count, 0);

          const allCategories = [{ name: 'All Categories', count: totalCount }, ...fetchedCategories];
          setCategories(allCategories);
        }
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    };
    fetchCategories();
  }, []);

  const [localPrice, setLocalPrice] = useState(maxPrice || 5000000);
  React.useEffect(() => {
    setLocalPrice(maxPrice);
  }, [maxPrice]);

  const handleFilterClick = () => {
    onPriceChange(localPrice);
  };

  return (
    <div className="bg-[#FBFBFB] p-4 lg:p-0 lg:bg-transparent">

      <div className="mb-8">
        <h3 className="font-bold text-lg text-gray-800 mb-4">Categories</h3>
        <ul className="space-y-3">
          {categories.map((cat, index) => (
            <li
              key={index}
              className="flex justify-between items-center group cursor-pointer"
              onClick={() => onCategoryChange(cat.name)}
            >
              <span className={`transition-colors duration-200 text-[15px]
                ${activeCategory === cat.name || (activeCategory === '' && cat.name === 'All Categories')
                  ? 'text-[#6A9739] font-bold'
                  : 'text-gray-500 group-hover:text-[#6A9739]'}`
              }>
                {cat.name}
              </span>
              <span className={`text-sm transition-colors duration-200
                 ${activeCategory === cat.name || (activeCategory === '' && cat.name === 'All Categories')
                  ? 'text-[#6A9739]'
                  : 'text-gray-400 group-hover:text-[#6A9739]'}`
              }>
                ({cat.count})
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-8">
        <h3 className="font-bold text-lg text-gray-800 mb-4">Price Range</h3>

        <div className="px-2">
          <input
            type="range"
            min="0"
            max="10000000"
            value={localPrice}
            onChange={(e) => setLocalPrice(e.target.value)}
            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#6A9739]"
          />
        </div>

        <div className="mt-3 text-sm text-gray-600 font-medium">
          Price: <span className="text-[#6A9739] font-bold">0 VND - {Number(localPrice).toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}</span>
        </div>

        <button
          onClick={handleFilterClick}
          className="mt-4 px-6 py-2 bg-[#6A9739] text-white font-bold rounded-lg text-sm hover:bg-[#5a8230] transition-colors shadow-sm shadow-green-200"
        >
          Filter
        </button>
      </div>
    </div>
  );
};

export default ProductFilter;