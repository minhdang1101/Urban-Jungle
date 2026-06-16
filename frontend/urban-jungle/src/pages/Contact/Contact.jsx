import React, { useState } from "react";
import backgroundAbout from "../../assets/img/backgroundAbout.jpg";
import { X, Menu, MapPin, Mail, Phone } from "lucide-react";
import Header from "../../components/Header/HeaderAbout/Header";
import Footer from "../../components/Footer/Footer";
import smallCard from "../../assets/img/smallcard.jpg";
import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
const Contact = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="font-roboto bg-white"
    >
      <div className="relative h-[600px] w-full">
        <Header />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundAbout})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4"
        >
          <span className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-[#8BC34A] drop-shadow-md">
            Contact us
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg">
            Let's Connect
          </h1>
        </motion.div>
        <button
          className="absolute right-6 top-6 z-50 text-white md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
        {isMobileMenuOpen && (
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-black/90 text-white md:hidden space-y-8">
            <a href="/" className="text-2xl font-bold">
              Home
            </a>
            <a href="#" className="text-2xl font-bold">
              Shop
            </a>
            <a href="/about" className="text-2xl font-bold">
              About
            </a>
            <a href="#" className="text-2xl font-bold">
              Contact
            </a>
          </div>
        )}
      </div>
      <div className="w-full bg-white py-[100px]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col items-center gap-[50px] lg:flex-row lg:items-center">
            <div className="w-full lg:w-1/2 lg:pl-10">
              <h2 className="mb-6 text-3xl text-black md:text-4xl lg:text-5xl leading-tight">
                Send Us a Message
              </h2>
              <div className="flex items-start gap-6 py-10">
                <div className="w-20 h-20 bg-[#eff5e6] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone
                    className="w-6 h-6 text-[#1a1a1a]"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <div className="mt-2">
                  <h3 className="text-xl font-semibold text-[#1a1a1a] mb-1">
                    Phone
                  </h3>
                  <p className="text-gray-600">555-1234-678</p>
                </div>
              </div>
              <div className="flex items-start gap-6 py-6 md:py-10">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#eff5e6] rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail
                    className="w-6 h-6 text-[#1a1a1a]"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <div className="mt-2 text-left">
                  <h3 className="text-xl font-semibold text-[#1a1a1a] mb-1">
                    Email
                  </h3>
                  <p className="text-gray-600">hello@urbanjungle.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6 py-6 md:py-8">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-[#eff5e6] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin
                    className="w-6 h-6 text-[#1a1a1a]"
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <div className="mt-2 text-left">
                  <h3 className="text-xl font-semibold text-[#1a1a1a] mb-1">
                    Address
                  </h3>
                  <p className="text-gray-600">123 Green Ave, Plant City</p>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2 pt-2">
              <form className="space-y-6 w-full max-w-lg mx-auto lg:mx-0" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label
                    htmlFor="name"
                    className="block text-base font-semibold text-[#1a1a1a] mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] focus:border-transparent transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-base font-semibold text-[#1a1a1a] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-base font-semibold text-[#1a1a1a] mb-2"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] focus:border-transparent transition-all"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-base font-semibold text-[#1a1a1a] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] focus:border-transparent transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
              </form>
              <div>
                <button
                  type="submit"
                  className="bg-[#8eb837] hover:bg-[#7da331] text-white font-semibold text-lg px-10 py-3 rounded-full transition-colors mt-2"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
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
            Browse our online store or visit us in person to experience the
            beauty of nature.
          </p>
          <button className="inline-block rounded-full bg-white px-10 py-4 text-base font-bold text-[#1A1A1A] transition-all duration-300 hover:bg-[#8BC34A] hover:text-white hover:scale-105 shadow-lg">
            Shop Now
          </button>
        </div>
      </div>
      <Footer />
      <button
        onClick={scrollToTop}
        className="fixed right-6 bottom-10 flex h-10 w-10 items-center justify-center rounded bg-[#7CB342] text-white shadow-lg transition hover:bg-[#6a9b36] hover:-translate-y-1"
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} />
      </button>
    </motion.div >
  );
};

export default Contact;
