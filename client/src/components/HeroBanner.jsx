import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import ktmRcImage from '../assets/ktm_rc.jpg';
import r15Image from '../assets/r15_blue.png';
import suspensionImage from '../assets/suspension.png';

const slides = [
  {
    id: 1,
    image: ktmRcImage,
    title: "PREMIUM SPARES",
    subtitle: "Min. 60% Off",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "ENGINE PARTS",
    subtitle: "Flat 40% Off",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "BRAKE SYSTEMS",
    subtitle: "Up to 50% Off",
  },
  {
    id: 4,
    image: r15Image,
    title: "ALL YAMAHA SPARES",
    subtitle: "Delivered in 2 Days!",
  },
  {
    id: 5,
    image: suspensionImage,
    title: "SUSPENSION",
    subtitle: "Min. 30% Off",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
    title: "RIDING GEAR",
    subtitle: "New Arrivals",
  }
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full flex flex-col bg-white">
      {/* Promotional Strip */}
      <div className="w-full bg-[#FEF4D4] py-4 md:py-6 flex justify-center items-center overflow-hidden border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1F2937] tracking-tight">
            FLAT <span className="font-sans">₹</span>300 OFF
          </h2>
          <p className="mt-2 text-[#282C3F] font-semibold text-sm md:text-base">
            On Your 1st Purchase Via <span className="text-[#FF3F6C] font-bold">SPARE.IN</span> App!
          </p>
        </div>
      </div>

      {/* Main Banner Carousel */}
      <div className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden bg-white mt-4 md:mt-8 container mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex flex-col md:flex-row shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100"
          >
            {/* Left Side: Image */}
            <div className="w-full md:w-[60%] h-1/2 md:h-full relative bg-white">
              <div 
                className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 flex items-center gap-2 text-sm font-bold tracking-widest text-[#282C3F]">
                <span className="text-[#FF3F6C] text-lg">⚙</span> SPARE.IN EXCLUSIVE
              </div>
            </div>

            {/* Right Side: Text Area */}
            <div className="w-full md:w-[40%] h-1/2 md:h-full bg-white flex flex-col justify-center items-center text-center p-8">
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-[#282C3F] text-4xl md:text-6xl font-serif mb-4"
              >
                {slides[currentSlide].title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-gray-600 font-sans text-xl md:text-2xl mb-8"
              >
                {slides[currentSlide].subtitle}
              </motion.p>
              
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="text-gray-500 hover:text-[#FF3F6C] transition-colors flex items-center gap-2 font-semibold text-sm tracking-widest"
              >
                <span className="text-lg">+</span> Explore
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20 bg-white/80 px-4 py-2 rounded-full backdrop-blur">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'w-2 bg-gray-800' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
