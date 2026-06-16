
import React, { useState, useRef, useEffect } from "react";
import {
  ShoppingBag,
  Star,
  Search,
  Menu,
  ShoppingCart,
  Minus,
  Plus,
  ArrowLeft,
  CheckCircle,
  Truck,
  ShieldCheck,
  Share2,
  Heart
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "../../components/Card/ProductCard";
import Header from "../../components/Header/HeaderShop/Header";
import Footer from "../../components/Footer/Footer";
import Toast from "../../components/Toast/Toast";
import MoMo from "../../assets/img/MOMO.png";
import VNPAY from "../../assets/img/VNPAY.png";
import Comment from "../../components/Comments/Comments";
import productService from "../../services/productService";
import { LoadingScreen } from '../../App';
import { useParams, Link, useNavigate } from "react-router-dom";
import cartService from "../../services/cartService";
import { useAuth } from "../../context/AuthContext";

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [toast, setToast] = useState("");
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const timerRef = useRef(null);

  const handleCloseToast = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setToast("");
      setIsFadingOut(false);
    }, 400);
  };

  const addToCart = async (product) => {
    if (!user) {
      alert("Please login to add items to cart!");
      navigate('/login');
      return;
    }
    const productId = product.id || product._id;

    try {
      await cartService.addProductToCart(user._id, productId, quantity);

      await cartService.addProductToCart(user._id, productId);
      if (quantity > 1) {
        await cartService.updateProductQuantityInCart(user._id, productId, quantity);
      }

      setIsFadingOut(false);
      setToast(`Added "${product.name}" to cart!`);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        handleCloseToast();
      }, 3000);
    } catch (error) {
      console.error("Failed to add to cart", error);
      setToast("Failed to add to cart.");
    }
  };

  const removeFromCart = async (id) => {
    if (!user) return;
    try {
      await cartService.removeProductFromCart(user._id, id);
      setToast("Removed from cart");
    } catch (error) {
      console.error("Remove failed", error);
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const [mainProduct, setMainProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      if (mainProduct && mainProduct.category) {
        try {
          const response = await productService.getProducts({ category: mainProduct.category });
          if (response && response.data) {
            const filtered = response.data
              .filter(p => (p.id || p._id) !== (mainProduct.id || mainProduct._id))
              .slice(0, 3);
            setRelatedProducts(filtered);
          }
        } catch (err) {
          console.error("Failed to fetch related products", err);
        }
      }
    };
    fetchRelatedProducts();
  }, [mainProduct]);


  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await productService.getProductById(id);
        if (!response || !response.data) {
          throw new Error("Product not found");
        }
        setMainProduct(response.data);
      } catch (error) {
        console.error("Failed to fetch product", error);
        setError("Failed to load product details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchProduct();
    }
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <LoadingScreen />
    )
  }

  if (error || !mainProduct) {
    return (
      <div className="flex h-screen items-center justify-center flex-col gap-6 bg-gray-50">
        <div className="text-xl text-gray-800 font-bold">{error || "Product not found"}</div>
        <p className="text-gray-500 max-w-md text-center">We couldn't find the plant you're looking for. It might have been moved or doesn't exist.</p>
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-8 py-3 bg-[#6A9739] text-white rounded-full hover:bg-[#5a8230] transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl font-bold"
        >
          <ArrowLeft size={20} />
          Go Back to Shop
        </button>
      </div>
    );
  }



  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <Header
      // Header manages cart count internally or via context usually, but here we passed local props.
      // We can remove these props if Header handles it, or pass dummy standard.
      // Checking Header code: existing Header receives no props in file provided earlier.
      // It seems Header was updated to likely use context or nothing.
      // Let's just remove the props as they were for local state.
      />

      <main className="container mx-auto px-4 py-[120px] lg:px-24 xl:px-32 ">

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative bg-[#F9F9F9] rounded-3xl overflow-hidden aspect-square group shadow-sm hover:shadow-md transition-shadow duration-300">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full cursor-zoom-in"
                onClick={() => setIsModalOpen(true)}
              >
                <img
                  src={mainProduct.image}
                  alt={mainProduct.name}
                  className="w-full h-full object-contain mix-blend-multiply p-8"
                />
              </motion.div>

              <div className="absolute top-6 right-6 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                <button
                  className="p-3 bg-white rounded-full shadow-lg hover:bg-[#6A9739] hover:text-white transition-colors"
                  onClick={() => setIsModalOpen(true)}
                >
                  <Search size={20} />
                </button>
                <button className="p-3 bg-white rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-colors">
                  <Heart size={20} />
                </button>
                <button className="p-3 bg-white rounded-full shadow-lg hover:bg-blue-500 hover:text-white transition-colors">
                  <Share2 size={20} />
                </button>
              </div>

              {mainProduct.countInStock > 0 && mainProduct.countInStock < 10 && (
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-orange-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
                  Low Stock
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col py-4"
          >
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-green-100 text-[#6A9739] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                {mainProduct.category}
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-4 leading-tight">
                {mainProduct.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} strokeWidth={2} />
                  ))}
                </div>
                <span className="text-sm text-gray-500 font-medium underline cursor-pointer hover:text-[#6A9739]">
                  {mainProduct.numReviews || 0} reviews
                </span>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span className={`text-sm font-medium ${mainProduct.countInStock > 0 ? "text-green-600" : "text-red-500"}`}>
                  {mainProduct.countInStock > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-3xl font-bold text-[#6A9739]">
                  {Number(mainProduct.price).toLocaleString()} VND
                </span>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8 text-lg font-light">
              {mainProduct.description}
            </p>

            <div className="border-t border-b border-gray-100 py-8 mb-8 space-y-6">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center border-2 border-gray-100 rounded-full p-1 bg-gray-50 w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-600 hover:text-black hover:shadow-md transition-all disabled:opacity-50"
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="text"
                    value={quantity}
                    readOnly
                    className="w-12 text-center bg-transparent font-bold text-lg focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-600 hover:text-black hover:shadow-md transition-all"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  className="flex-1 min-w-[200px] rounded-full bg-[#6A9739] px-8 py-3.5 font-bold text-white transition-all hover:bg-[#5a8230] hover:shadow-lg hover:shadow-green-200 active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wide text-sm"
                  onClick={() => addToCart(mainProduct)}
                  disabled={mainProduct.countInStock === 0}
                >
                  <ShoppingBag size={20} />
                  {mainProduct.countInStock === 0 ? "Out of Stock" : "Add to cart"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="p-2 bg-white rounded-full text-[#6A9739] shadow-sm">
                  <Truck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Free Shipping</h4>
                  <p className="text-xs text-gray-500">On all orders over 500k VND</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <div className="p-2 bg-white rounded-full text-[#6A9739] shadow-sm">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-900">Quality Guarantee</h4>
                  <p className="text-xs text-gray-500">30-day return policy</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest text-center">Guaranteed Safe Checkout</p>
              <div className="flex flex-wrap justify-center items-center gap-4 opacity-70 grayscale transition-all hover:grayscale-0 hover:opacity-100">
                <div className="bg-white border border-gray-200 rounded-lg p-2 h-10 w-16 flex items-center justify-center shadow-sm">
                  <img src={VNPAY} alt="VNPAY" className="h-full object-contain" />
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-2 h-10 w-16 flex items-center justify-center shadow-sm">
                  <img src={MoMo} alt="Momo" className="h-full object-contain" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-24 space-y-24">
          <Comment product={mainProduct} />

          <div className="relative">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold text-[#1A1A1A]">You May Also Like</h2>
              <Link to="/shop" className="text-[#6A9739] font-medium hover:underline underline-offset-4">View All</Link>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-screen"
            >
              <img
                src={mainProduct.image}
                alt={mainProduct.name}
                className="w-full h-full max-h-[90vh] object-contain"
              />
              <button
                className="absolute -top-12 right-0 text-white/50 hover:text-white transition-colors"
                onClick={() => setIsModalOpen(false)}
              >
                <Menu className="rotate-45" size={40} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductPage;
