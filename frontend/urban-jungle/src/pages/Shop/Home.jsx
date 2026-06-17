import React, { useEffect, useState } from 'react';
import { CheckCircle, ChevronDown, ChevronUp, Leaf, ShieldCheck, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import backgroundAbout from '../../assets/img/backgroundAbout.jpg';
import Header from '../../components/Header/HeaderShop/Header';
import { useAuth } from '../../context/AuthContext';
import List from '../../components/Products/List';
import Footer from '../../components/Footer/Footer';
import Toast from '../../components/Toast/Toast';
import ProductFilter from '../../components/Products/ProductFilter';

const Home = () => {
  const [toast, setToast] = useState('');
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [productCount, setProductCount] = useState(0);
  const { user } = useAuth();
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 10000000,
    sortBy: '',
  });

  const handleCategoryChange = (category) => {
    setFilters((prev) => ({ ...prev, category: category === 'All Categories' ? '' : category }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowMobileFilter(false);
  };

  const handlePriceChange = (maxPrice) => {
    setFilters((prev) => ({ ...prev, maxPrice }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowMobileFilter(false);
  };

  const sortLabel = filters.sortBy === 'price:asc'
    ? 'Price: Low to High'
    : filters.sortBy === 'price:desc'
      ? 'Price: High to Low'
      : 'Newest Arrivals';

  useEffect(() => {
    setIsSortOpen(false);
  }, [filters.sortBy]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-light">
      <div className="group relative mb-10 min-h-[420px] w-full overflow-hidden md:min-h-[500px]">
        <Header />
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${backgroundAbout})` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(7,18,6,0.72),rgba(16,41,11,0.48),rgba(19,26,14,0.3))]"></div>
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-10 pt-28 text-white md:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm">
              <Sparkles size={16} />
              Fresh plants for calmer rooms and better corners
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight drop-shadow-md md:text-6xl">
              Find plants that feel easy to live with
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-100 md:text-lg">
              Browse hand-picked indoor plants, compare prices quickly, and jump into support chat when you need care tips or order help.
            </p>
          </div>

          <div className="mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm">
              <Leaf size={18} className="text-lime-200" />
              <p className="mt-3 text-sm font-semibold">Curated by category</p>
              <p className="mt-1 text-sm text-white/75">Browse faster with clearer plant groupings.</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm">
              <SlidersHorizontal size={18} className="text-lime-200" />
              <p className="mt-3 text-sm font-semibold">Quick filters</p>
              <p className="mt-1 text-sm text-white/75">Set budget and sorting without leaving the list.</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm">
              <ShieldCheck size={18} className="text-lime-200" />
              <p className="mt-3 text-sm font-semibold">Support built in</p>
              <p className="mt-1 text-sm text-white/75">AI help and seller chat stay close when you need them.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:block">
            <div className="surface-panel sticky top-24 p-6">
              <ProductFilter
                activeCategory={filters.category}
                onCategoryChange={handleCategoryChange}
                maxPrice={filters.maxPrice}
                onPriceChange={handlePriceChange}
              />
            </div>
          </div>

          <div className="col-span-1 lg:col-span-9">
            <div className="surface-panel mb-8 overflow-hidden">
              <div className="flex flex-col gap-5 p-5 sm:p-6">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Shop dashboard</p>
                    <h2 className="mt-2 text-2xl font-bold text-dark">Browse with less friction</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-gray-500">
                      {user ? `Welcome back, ${user.full_name || user.email}.` : 'You can explore first and sign in when you are ready.'}{' '}
                      {productCount} product{productCount === 1 ? '' : 's'} available with the current filters.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <div className="rounded-full bg-lime-50 px-3 py-2 text-sm font-medium text-secondary">
                      {filters.category || 'All categories'}
                    </div>
                    <div className="rounded-full bg-gray-100 px-3 py-2 text-sm font-medium text-gray-600">
                      {sortLabel}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-[auto_1fr_auto] md:items-center">
                  <button
                    type="button"
                    onClick={() => setShowMobileFilter(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-secondary/90 lg:hidden"
                  >
                    <SlidersHorizontal size={18} />
                    Open Filters
                  </button>

                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-lime-100 bg-lime-50 px-3 py-2 text-sm font-medium text-secondary">
                      Budget up to {Number(filters.maxPrice).toLocaleString('vi-VN')} VND
                    </span>
                    {filters.category && (
                      <button
                        type="button"
                        onClick={() => handleCategoryChange('All Categories')}
                        className="rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-gray-300 hover:bg-gray-50"
                      >
                        Clear category
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-3">
                    <span className="text-sm font-medium text-gray-500">Sort by</span>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsSortOpen((prev) => !prev)}
                        className="flex min-w-[210px] items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white py-3 pl-4 pr-3 text-sm font-semibold text-gray-700 transition-all hover:border-lime-200 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-lime-100"
                      >
                        <span>{sortLabel}</span>
                        {isSortOpen ? <ChevronUp size={16} className="text-lime-600" /> : <ChevronDown size={16} className="text-gray-400" />}
                      </button>

                      {isSortOpen && (
                        <>
                          <div className="fixed inset-0 z-30" onClick={() => setIsSortOpen(false)}></div>
                          <div className="absolute right-0 top-full z-40 mt-2 w-full min-w-[220px] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
                            <div className="py-1">
                              {[
                                { label: 'Newest Arrivals', value: '' },
                                { label: 'Price: Low to High', value: 'price:asc' },
                                { label: 'Price: High to Low', value: 'price:desc' },
                              ].map((option) => (
                                <button
                                  key={option.value}
                                  type="button"
                                  onClick={() => setFilters((prev) => ({ ...prev, sortBy: option.value }))}
                                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                                    filters.sortBy === option.value
                                      ? 'bg-lime-50 text-lime-700'
                                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                  }`}
                                >
                                  {option.label}
                                  {filters.sortBy === option.value && <CheckCircle size={14} className="text-lime-500" />}
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <List filters={filters} onProductCountChange={setProductCount} />
          </div>
        </div>
      </div>

      {showMobileFilter && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowMobileFilter(false)}
          ></div>

          <div className="relative h-full w-[320px] transform overflow-y-auto bg-white shadow-2xl transition-transform">
            <div className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Filters</h3>
                  <p className="mt-1 text-sm text-gray-500">Adjust category and budget without leaving the page.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowMobileFilter(false)}
                  className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100"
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
      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  );
};

export default Home;
