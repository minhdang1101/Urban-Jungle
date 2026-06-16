import backgroundAbout from "../../assets/img/backgroundAbout.jpg";
import { X, Menu } from "lucide-react";
import Header from "../../components/Header/HeaderAbout/Header";
import aboutImage from "../../assets/img/stats-count.jpg";
import ValueCard from "../../components/About/ValueCard";
import ourMission from "../../assets/img/our-mission.jpg";
import MissionItem from "../../components/About/MissionItem";
import Footer from "../../components/Footer/Footer";
import smallCard from "../../assets/img/smallcard.jpg";
import { motion } from "framer-motion";
import React, { useState } from "react";
import { ChevronUp } from "lucide-react";
const About = () => {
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
            About Us
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg max-w-4xl">
            We are Passionate <br /> About Our Work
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
      {/* Purpose of Team */}
      <div className="w-full bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col items-center gap-[50px] lg:flex-row lg:items-center">
            <div className="w-full lg:w-1/2">
              <img
                src={aboutImage}
                alt="About Urban Jungle"
                className="h-full w-full rounded-lg object-cover shadow-xl lg:h-[500px]"
              />
            </div>
            <div className="w-full lg:w-1/2 lg:pl-10">
              <h2 className="mb-6 text-3xl text-black md:text-4xl lg:text-5xl leading-tight">
                We strive to provide our customers with the highest quality
              </h2>
              <p className="mb-8 text-base text-gray-600 leading-relaxed">
                Urban Jungle Co. was founded in 1960 by a group of plant
                enthusiasts who recognized the positive impact that plants can
                have on our lives. Whether it’s purifying the air, reducing
                stress, or simply adding a touch of beauty to your environment,
                plants are more than just decoration—they’re a lifestyle.
              </p>

              <div className="my-8 h-px w-full bg-gray-300 opacity-50"></div>

              <div className="bg-white">
                <div className="max-w-3xl mx-auto">
                  <blockquote className="mb-8 text-base text-gray-600 leading-relaxed">
                    "We love what we do & create partnerships with our clients
                    to ensure their digital transformation is positioned for
                    long-term success."
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <img
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
                      alt="Karen Lynn"
                      className="w-14 h-14 rounded-full object-cover shadow-sm"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">
                        Karen Lynn
                      </h4>
                      <p className="text-gray-500 text-sm">
                        CEO & Co-founder @ Company
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About Team */}
      <div className="bg-[#eff5e6] py-20 px-6 xl:px-0">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight">
              Our Core Values that Drive <br className="hidden md:block" />{" "}
              Everything We Do
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 px-6">
          <ValueCard
            title="Passionate About Work"
            desc="Passion for work is a enthusiasm and excitement for what you do."
          />
          <ValueCard
            title="Creative team members"
            desc="A creative team is to design and execute campaigns & encourage."
          />
          <ValueCard
            title="Innovation solutions"
            desc="Using either completely concepts finding new ways of using existing."
          />
          <ValueCard
            title="Qualitiful products"
            desc="Product quality refers to how well a product satisfies our customer."
          />
          <ValueCard
            title="Customer satisfaction"
            desc="Happy customers are delighted because of the customer service."
          />
          <ValueCard
            title="Simplicity interface"
            desc="Simplicity is used loosely to refer to the need to minimize a process."
          />
        </div>
      </div>

      {/* Mission */}
      <div className="w-full bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-col items-center gap-[50px] lg:flex-row lg:items-center">
            <div className="w-full lg:w-1/2 lg:pl-10">
              <h2 className="mb-6 text-3xl text-black md:text-4xl lg:text-5xl leading-tight">
                Our mission
              </h2>
              <p className="mb-8 text-base text-gray-600 leading-relaxed">
                Our mission is to make the world a greener place, one plant at a
                time. We strive to provide our customers with the highest
                quality plants and plant care products, along with the knowledge
                and support to help them thrive.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 max-w-4xl">
                <MissionItem text="Quality and Variety" />
                <MissionItem text="Expert Guidance" />
                <MissionItem text="Sustainable Practices" />
                <MissionItem text="Experienced Team" />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <img
                src={ourMission}
                alt="About Urban Jungle"
                className="h-full w-full rounded-lg object-cover shadow-xl lg:h-[500px]"
              />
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

export default About;
