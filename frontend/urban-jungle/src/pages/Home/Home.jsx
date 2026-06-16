import React, { useState } from 'react';
import { ShoppingBag, Facebook, Instagram, Youtube, X, Menu, ChevronUp, CreditCard, Truck, Package, Heart, Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import backgroundImage from '../../assets/img/background-img.jpg';
import Footer from '../../components/Footer/Footer';
import Header from '../../components/Header/HeaderHome/Header';
import product1Img from '../../assets/img/product-01.jpg';
import product2Img from '../../assets/img/product-02.jpg';
import product3Img from '../../assets/img/product-03.jpg';
import housePlantImg from '../../assets/img/house-plant.jpg';
import dessertBloomImg from '../../assets/img/dessert-bloom.jpg';
import succulentImg from '../../assets/img/succulents.jpg';
import outdoorPlantImg from '../../assets/img/outdoor-plant.jpg';
import flashSaleBg from '../../assets/img/flash-sale-bg.jpg';
import aboutImage from '../../assets/img/stats-count.jpg';
import popularProductsImg1 from '../../assets/img/product-03.jpg';
import popularProductsImg2 from '../../assets/img/product-04.jpg';
import popularProductsImg3 from '../../assets/img/product-05.jpg';
import ProductCard from '../../components/Card/ProductCard';
import smallCard from '../../assets/img/smallcard.jpg';

const Home = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const features = [
    {
      icon: <CreditCard size={32} strokeWidth={1.5} />,
      title: "Secure Payment",
      desc: "Elementum feugiat diam"
    },
    {
      icon: <Truck size={32} strokeWidth={1.5} />,
      title: "Free Shipping",
      desc: "For $50 order"
    },
    {
      icon: <Package size={32} strokeWidth={1.5} />,
      title: "Delivered with Care",
      desc: "Lacinia pellentesque leo"
    },
    {
      icon: <Heart size={32} strokeWidth={1.5} />,
      title: "Excellent Service",
      desc: "Blandit gravida viverra"
    }
  ];

  const testimonials = [
    {
      id: 1,
      text: "I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.",
      name: "Mark Thompson",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
      id: 2,
      text: "I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.",
      name: "James Anderson",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
    },
    {
      id: 3,
      text: "Their team exceeded our expectations. Their creative approach and attention to detail brought our vision to life. Highly recommended!",
      name: "Sarah Jenkins",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
    }
  ];

  const trendingProducts = [
    {
      id: 1,
      name: "Zen Bamboo Grove",
      category: "Indoor Plants",
      price: "$90.00",
      image: product1Img
    },
    {
      id: 2,
      name: "Starlight Succulent",
      category: "Indoor Plants",
      price: "$95.00",
      image: product2Img
    },
    {
      id: 3,
      name: "Silver Mist",
      category: "Indoor Plants",
      price: "$92.00",
      image: product3Img
    }
  ];
  const categories = [
    { id: 1, name: "Houseplants", image: housePlantImg },
    { id: 2, name: "Outdoor Plants", image: outdoorPlantImg },
    { id: 3, name: "Succulents", image: succulentImg },
    { id: 4, name: "Desert Bloom", image: dessertBloomImg },
  ];

  const popularProducts = [
    {
      id: 4,
      name: "Desert Bloom",
      category: "Indoor Plants",
      price: "$70.00",
      image: popularProductsImg1,
    },
    {
      id: 5,
      name: "Golden Glow",
      category: "Indoor Plants",
      price: "$85.00",
      image: popularProductsImg2,
    },
    {
      id: 6,
      name: "Silver Mist",
      category: "Indoor Plants",
      price: "$92.00",
      image: popularProductsImg3,
    }
  ];
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return (
    <div className="font-roboto bg-white">
      <div className="relative h-screen w-full overflow-hidden">

        <div className="absolute inset-0 z-0">
          <img
            src={backgroundImage}
            alt="Urban Jungle Background"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <Header />

        <button className="absolute right-6 top-6 z-50 text-white md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>

        {isMobileMenuOpen && (
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-black/90 text-white md:hidden space-y-8">
            <a href="/" className="text-2xl font-bold">Home</a>
            <a href="/shop" className="text-2xl font-bold">Shop</a>
            <a href="/about" className="text-2xl font-bold">About</a>
            <a href="/contact" className="text-2xl font-bold">Contact</a>
          </div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center text-white pb-32"
        >
          <p className="mb-4 text-sm font-bold tracking-[0.3em] uppercase text-[#8BC34A] drop-shadow-md">
            Welcome to Urban Jungle Co.
          </p>
          <h1 className="mb-8 max-w-5xl text-5xl font-extrabold leading-tight sm:text-6xl md:text-7xl drop-shadow-lg">
            Discover the Beauty of <br className="hidden md:block" />
            Nature at Your Fingertips
          </h1>
          <button className="rounded-full bg-[#8BC34A] px-10 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-[#7cb342] hover:scale-105 hover:shadow-[0_0_20px_rgba(139,195,74,0.5)] shadow-lg active:scale-95">
            Shop Now
          </button>
        </motion.div>

      </div>
      <div className="mx-auto max-w-7xl px-6 md:px-12 bg-white py-20 border-b border-gray-100 font-roboto">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center group cursor-default p-6 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-xl hover:-translate-y-2">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#ECF4D6] text-[#1A1A1A] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#8BC34A] group-hover:text-white shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-[#1A1A1A]">
                  {feature.title}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="my-[40px] h-px w-full bg-gray-300 opacity-50"></div>

        <div className="mx-auto max-w-7xl px-6 md:px-12 py-24">
          <h2 className="mb-12 text-center text-3xl font-semibold text-[#1A1A1A] md:text-4xl">
            Trending Products
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
      {/* FlashSale */}
      <div className="relative w-full py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={flashSaleBg}
            alt="Flash Sale Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0F2310]/80"></div>
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">
            Flash Sale: Up to 50% Off <br /> On Select Items!
          </h2>
          <p className="mb-10 text-base text-gray-200 md:text-lg">
            Don't miss out on our flash sale event! For a limited time, enjoy up to 50% off on a selection of our best-selling products.
          </p>
          <button className="inline-block rounded-full bg-white px-10 py-4 text-base font-bold text-[#1A1A1A] transition-all duration-300 hover:bg-[#8BC34A] hover:text-white hover:scale-105 shadow-lg">
            Shop Now
          </button>
        </div>
      </div>
      {/* Categories */}
      <div className="w-full bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12]">
          <h2 className="mb-16 text-center text-3xl font-semibold text-[#1A1A1A] md:text-4xl">
            Our Categories
          </h2>

          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-8 min-w-max md:grid md:grid-cols-4 md:min-w-full">
              {categories.map((cat) => (
                <div key={cat.id} className="group flex flex-col items-center cursor-pointer flex-shrink-0 md:flex-shrink py-[20px]">
                  <div className="mb-6 h-56 w-56 overflow-hidden rounded-full shadow-xl border-4 border-white transition-all duration-500 group-hover:scale-105 group-hover:border-[#8BC34A]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:rotate-3 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] transition-colors group-hover:text-[#658C34] tracking-wide">
                    {cat.name}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* About Us Section */}
      <div className="w-full bg-[#ECF4D6] py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center">
            <div className="w-full lg:w-1/2">
              <img
                src={aboutImage}
                alt="About Urban Jungle"
                className="h-[400px] w-full rounded-lg object-cover shadow-xl lg:h-[500px]"
              />
            </div>
            <div className="w-full lg:w-1/2 lg:pl-10">
              <h2 className="mb-6 text-3xl font-bold text-[#1A1A1A] md:text-4xl lg:text-5xl leading-tight">
                Your Premier Destination for All Green.
              </h2>
              <p className="mb-8 text-base text-gray-600 leading-relaxed">
                At Urban Jungle Co., we believe in the transformative power of plants. Whether you're a seasoned gardener or just starting your green journey, our curated selection of plants will inspire and enrich your living space.
              </p>

              <div className="my-8 h-px w-full bg-gray-300 opacity-50"></div>

              <div className="flex gap-12">
                <div>
                  <span className="block text-3xl font-bold text-[#1A1A1A]">98%</span>
                  <span className="text-sm text-gray-600">Customer Satisfaction</span>
                </div>
                <div>
                  <span className="block text-3xl font-bold text-[#1A1A1A]">103K</span>
                  <span className="text-sm text-gray-600">Plants Sold</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Popular Products */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-24">
        <h2 className="mb-12 text-center text-3xl font-semibold text-[#1A1A1A] md:text-4xl">
          Popular Products
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      {/* Testimonials */}
      <div className="w-full bg-[#ECF4D6] pb-24 pt-10">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="mb-4 text-3xl font-bold text-[#1A1A1A] md:text-4xl lg:text-5xl">What Our Customers Say</h2>
                <p className="text-gray-600">Discover the reasons why people loves us and become your go-to partner.</p>
              </div>

              <div className="rounded-2xl bg-white p-10 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Quote size={120} />
                </div>
                <Quote className="mb-4 text-[#8BC34A] fill-[#8BC34A]" size={40} />
                <p className="mb-6 text-gray-700 leading-relaxed italic">"{testimonials[0].text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonials[0].image} alt={testimonials[0].name} className="h-12 w-12 rounded-full object-cover" />
                  <span className="font-medium text-[#1A1A1A]">{testimonials[0].name}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-8 pt-0 lg:pt-20">
              {testimonials.slice(1).map((item) => (
                <div key={item.id} className="rounded-2xl bg-white p-10 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Quote size={120} />
                  </div>
                  <Quote className="mb-4 text-[#8BC34A] fill-[#8BC34A]" size={40} />
                  <p className="mb-6 text-gray-700 leading-relaxed italic">"{item.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="h-12 w-12 rounded-full object-cover" />
                    <span className="font-medium text-[#1A1A1A]">{item.name}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
      {/* Call to Action */}
      <div className="relative w-full py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={smallCard}
            alt="Small Card Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0F2310]/80"></div>
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <h2 className="mb-4 text-3xl font-bold md:text-5xl">
            Ready to Find your Perfect Plant?
          </h2>
          <p className="mb-10 text-base text-gray-200 md:text-lg">
            Browse our online store or visit us in person to experience the beauty of nature.
          </p>
          <button className="inline-block rounded-full bg-white px-10 py-4 text-base font-bold text-[#1A1A1A] transition-all duration-300 hover:bg-[#8BC34A] hover:text-white hover:scale-105 shadow-lg">
            Shop Now
          </button>
        </div>
      </div>
      {/* Footer */}
      <Footer />
      <button
        onClick={scrollToTop}
        className="fixed right-6 bottom-10 flex h-10 w-10 items-center justify-center rounded bg-[#7CB342] text-white shadow-lg transition hover:bg-[#6a9b36] hover:-translate-y-1"
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} />
      </button>
    </div>
  );
};

export default Home;