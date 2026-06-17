import React, { useEffect, useState } from 'react';
import productService from '../../services/productService';

const ProductFilter = ({ activeCategory, onCategoryChange, maxPrice, onPriceChange }) => {
  const [categories, setCategories] = useState([
    { id: 'all', name: 'All Categories', count: 0 },
  ]);
  const [localPrice, setLocalPrice] = useState(maxPrice || 5000000);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await productService.getCategories();
        if (result && result.data) {
          const totalCount = result.data.reduce((sum, cat) => sum + cat.count, 0);
          setCategories([{ name: 'All Categories', count: totalCount }, ...result.data]);
        }
      } catch (error) {
        console.error('Failed to fetch categories', error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    setLocalPrice(maxPrice);
  }, [maxPrice]);

  const quickPrices = [500000, 1000000, 2000000, 5000000];

  return (
    <div className="bg-[#FBFBFB] p-4 lg:bg-transparent lg:p-0">
      <div className="mb-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-800">Categories</h3>
          <p className="mt-1 text-sm text-gray-500">Narrow the product list to the type of plant you want.</p>
        </div>

        <ul className="space-y-2">
          {categories.map((cat, index) => {
            const isActive = activeCategory === cat.name || (activeCategory === '' && cat.name === 'All Categories');

            return (
              <li key={index}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(cat.name)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                    isActive
                      ? 'border-secondary bg-secondary/10 shadow-sm'
                      : 'border-transparent bg-white hover:border-lime-100 hover:bg-lime-50/40'
                  }`}
                >
                  <span className={`text-[15px] ${isActive ? 'font-semibold text-secondary' : 'text-gray-600'}`}>
                    {cat.name}
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isActive ? 'bg-white text-secondary' : 'bg-gray-100 text-gray-500'}`}>
                    {cat.count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mb-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-800">Price Range</h3>
          <p className="mt-1 text-sm text-gray-500">Set a budget ceiling to keep browsing focused.</p>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
          <input
            type="range"
            min="0"
            max="10000000"
            value={localPrice}
            onChange={(event) => setLocalPrice(Number(event.target.value))}
            className="w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-[#6A9739]"
          />

          <div className="mt-4 rounded-2xl bg-lime-50 px-4 py-3 text-sm text-gray-700">
            Showing products from <span className="font-semibold text-secondary">0 VND</span> to{' '}
            <span className="font-semibold text-secondary">
              {Number(localPrice).toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {quickPrices.map((price) => (
              <button
                key={price}
                type="button"
                onClick={() => {
                  setLocalPrice(price);
                  onPriceChange(price);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  Number(localPrice) === price
                    ? 'bg-secondary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Under {price.toLocaleString('vi-VN')} VND
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onPriceChange(localPrice)}
          className="mt-4 w-full rounded-xl bg-[#6A9739] px-6 py-3 text-sm font-bold text-white shadow-sm shadow-green-200 transition-colors hover:bg-[#5a8230]"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default ProductFilter;
