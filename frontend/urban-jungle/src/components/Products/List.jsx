import React, { useEffect, useState } from 'react';
import productService from '../../services/productService';
import CategorySection from '../Category/CategorySection';

const List = ({ filters, onProductCountChange }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      try {
        const response = await productService.getProducts(filters);
        if (response && response.data) {
          setProducts(response.data);
          onProductCountChange?.(response.data.length);
        } else {
          setProducts([]);
          onProductCountChange?.(0);
        }
      } catch (error) {
        console.error('Failed to fetch products', error);
        setProducts([]);
        onProductCountChange?.(0);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters, onProductCountChange]);

  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }

    acc[product.category].push(product);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="py-2">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-[1.25rem] border border-white/70 bg-white p-4 shadow-sm">
              <div className="aspect-[4/4.8] animate-pulse rounded-2xl bg-gray-100"></div>
              <div className="mt-4 h-4 w-20 animate-pulse rounded bg-gray-100"></div>
              <div className="mt-3 h-6 w-3/4 animate-pulse rounded bg-gray-100"></div>
              <div className="mt-3 h-4 w-full animate-pulse rounded bg-gray-100"></div>
              <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-gray-100"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="surface-panel px-8 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary">No matches</p>
        <h3 className="mt-3 text-3xl font-bold text-dark">No plants match these filters</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-500">
          Try a broader category or raise the price range a little so we can show more options.
        </p>
      </div>
    );
  }

  return (
    <div className="py-2">
      {Object.keys(groupedProducts).map((category) => (
        <CategorySection
          key={category}
          category={category}
          products={groupedProducts[category]}
        />
      ))}
    </div>
  );
};

export default List;
