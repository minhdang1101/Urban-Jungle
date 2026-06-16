import React, { useState, useEffect, useRef } from "react";
import { X, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";
import backgroundAbout from "../../assets/img/backgroundAbout.jpg";
import Header from "../../components/Header/HeaderShop/Header";
import { useAuth } from "../../context/AuthContext";
import List from "../../components/Products/List";
import Footer from "../../components/Footer/Footer";
import Toast from "../../components/Toast/Toast";
import ProductFilter from "../../components/Products/ProductFilter";
import cartService from "../../services/cartService";

const Home = () => {
  // Cart state managed by CartContext
  const [toast, setToast] = useState('');
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const { user } = useAuth();
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 10000000,
    sortBy: ''
  });
  const timerRef = useRef(null);

  const handleCategoryChange = (category) => {
    setFilters(prev => ({ ...prev, category: category === 'All Categories' ? '' : category }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowMobileFilter(false);
  };

  const handlePriceChange = (maxPrice) => {
    setFilters(prev => ({ ...prev, maxPrice }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowMobileFilter(false);
  };

  const handleSortChange = (e) => {
    setFilters(prev => ({ ...prev, sortBy: e.target.value }));
  };

  const handleCloseToast = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setToast('');
      setIsFadingOut(false);
    }, 400);
  };

  /* addToCart handled by ProductCard internally using CartContext */
  const addToCart = async (product) => {
    // Legacy support if needed, but ProductCard handles it now
    console.log("addToCart in Home called but unused by ProductCard");
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
  return (
    <div className="bg-light font-roboto relative overflow-x-hidden min-h-screen">

      {/* Hero Section */}
      <div className="relative h-[300px] md:h-[400px] w-full mb-10 group overflow-hidden">
        <Header />
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${backgroundAbout})` }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30"></div>
        </div>
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4 pt-16">
          <h3 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight drop-shadow-md">Shop Plants</h3>
          <p className="mt-4 text-lg text-gray-100 max-w-lg font-light">
            Bring nature into your home with our curated election of plants.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <ProductFilter
                activeCategory={filters.category}
                onCategoryChange={handleCategoryChange}
                maxPrice={filters.maxPrice}
                onPriceChange={handlePriceChange}
              />
            </div>
          </div>


          <div className="col-span-1 lg:col-span-9">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 w-full sm:w-auto mb-4 sm:mb-0">
                <button
                  onClick={() => setShowMobileFilter(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors font-medium text-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                  Filters
                </button>
                <span className="text-gray-600 font-medium hidden sm:block">All Products</span>
              </div>

              <div className="flex gap-3 items-center w-full sm:w-auto justify-end">
                <span className="text-sm text-gray-500 font-medium">Sort by:</span>
                <div className="relative">
                  <button
                    onClick={() => setIsSortOpen(!isSortOpen)}
                    className="flex items-center gap-2 pl-4 pr-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-lime-200 transition-all focus:outline-none focus:ring-2 focus:ring-lime-100 min-w-[180px] justify-between"
                  >
                    <span>
                      {filters.sortBy === '' && 'Newest Arrivals'}
                      {filters.sortBy === 'price:asc' && 'Price: Low to High'}
                      {filters.sortBy === 'price:desc' && 'Price: High to Low'}
                    </span>
                    {isSortOpen ? <ChevronUp size={16} className="text-lime-600" /> : <ChevronDown size={16} className="text-gray-400" />}
                  </button>

                  {isSortOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-30"
                        onClick={() => setIsSortOpen(false)}
                      ></div>
                      <div className="absolute right-0 top-full mt-2 w-full min-w-[200px] bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-40 animate-slide-in-top">
                        <div className="py-1">
                          {[
                            { label: 'Newest Arrivals', value: '' },
                            { label: 'Price: Low to High', value: 'price:asc' },
                            { label: 'Price: High to Low', value: 'price:desc' }
                          ].map((option) => (
                            <button
                              key={option.value}
                              onClick={() => {
                                handleSortChange({ target: { value: option.value } });
                                setIsSortOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-between group ${filters.sortBy === option.value
                                  ? 'bg-lime-50 text-lime-700'
                                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                            >
                              {option.label}
                              {filters.sortBy === option.value && (
                                <CheckCircle size={14} className="text-lime-500" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <List addToCart={addToCart} filters={filters} />
          </div>
        </div>
      </div>

      {showMobileFilter && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileFilter(false)}
          ></div>

          <div className="relative w-[300px] h-full bg-white shadow-2xl overflow-y-auto transform transition-transform animate-slide-in-right">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Filters</h3>
                <button
                  onClick={() => setShowMobileFilter(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
                >
                  <X size={24} />
                </button>
              </div>
              <ProductFilter
                activeCategory={filters.category}
                onCategoryChange={handleCategoryChange}
                maxPrice={filters.maxPrice}
                onPriceChange={handlePriceChange}
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
      {toast && (
        <Toast
          message={toast}
          onClose={() => setToast('')}
        />
      )}

    </div>
  );
};

export default Home;