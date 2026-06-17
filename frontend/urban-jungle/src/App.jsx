import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ProtectedRoute from './components/ProtectedRoute';
import nprogress from 'nprogress';
import 'nprogress/nprogress.css';
import AIChatBot from './components/ChatBoxAI/ChatBoxAI';
import ShopChatBox from './components/ShopChatBox/ShopChatBox';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
nprogress.configure({ showSpinner: false, speed: 500 });
const Login = lazy(() => import('./pages/Login/Login'));
const SignUp = lazy(() => import('./pages/SignUp/SignUp'));
const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Contact = lazy(() => import('./pages/Contact/Contact'));

const Shop = lazy(() => import('./pages/Shop/Home'));
const EditProfile = lazy(() => import('./pages/Profile/Profile'));
const ProductPage = lazy(() => import('./pages/Shop/ProductPage'));
const CheckoutPage = lazy(() => import('./pages/Shop/Checkout'));
const ViewCart = lazy(() => import('./pages/Shop/ViewCart'));
const OrderDetailPage = lazy(() => import('./pages/Order/OrderDetailPage'));
const OrderTrackingPage = lazy(() => import('./pages/Order/OrderTrackingPage'));
export const LoadingScreen = () => (
  <div className="flex items-center justify-center h-screen bg-gray-50">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
  </div>
);

function App() {
  const location = useLocation();
  const hiddenPaths = ['/login', '/signup', '/logout', '/', '/about', '/contact'];
  const isChatHidden = hiddenPaths.includes(location.pathname);

  useEffect(() => {
    nprogress.start();
    const timer = setTimeout(() => {
      nprogress.done();
    }, 300);

    return () => {
      clearTimeout(timer);
      nprogress.done();
    };
  }, [location.pathname]);

  return (
    <ToastProvider>
      <CartProvider>
        <Suspense fallback={<LoadingScreen />}>
          {!isChatHidden && (
            <>
              <AIChatBot />
              <ShopChatBox />
            </>
          )}
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/logout" element={<Login />} />
              <Route path="/view" element={<ViewCart />} />
              <Route path="/profile" element={<EditProfile />} />
              <Route path="/shop/product/:id" element={<ProductPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/account/orders/:id" element={<OrderDetailPage />} />
              <Route path="/account/orders/:id/track" element={<OrderTrackingPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/shop" element={<Shop />} />
              </Route>

            </Routes>
          </AnimatePresence>
        </Suspense>
      </CartProvider>
    </ToastProvider>
  );
}

export default App;
