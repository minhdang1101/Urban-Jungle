import React, { useState, useEffect } from 'react';
import productService from '../../services/productService';
import CategorySection from '../Category/CategorySection';

const List = ({ addToCart, filters }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await productService.getProducts(filters);
        if (response && response.data) {
          setProducts(response.data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch products", error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters]);

  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#8BC34A]"></div>
          <p className="mt-2 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      {Object.keys(groupedProducts).map((category) => (
        <CategorySection
          key={category}
          category={category}
          products={groupedProducts[category]}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
};

export default List;