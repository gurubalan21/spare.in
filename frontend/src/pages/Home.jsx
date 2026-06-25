import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaHeart, FaStar, FaCamera } from 'react-icons/fa';

// Dummy data for Brands
const BRANDS = ['YAMAHA', 'KTM', 'HONDA', 'ROYAL ENFIELD', 'TVS', 'BAJAJ', 'SUZUKI'];

// Dummy data for Products
const PRODUCTS = [
  { id: 1, name: 'Brembo Master Cylinder', category: 'Brakes', bike: 'KTM Duke 390', price: '₹4,500', rating: 4.8, image: '/images/hero_brake.png' },
  { id: 2, name: 'Akrapovic Exhaust', category: 'Exhaust', bike: 'Yamaha R15', price: '₹12,000', rating: 5.0, image: '/images/exhaust.png' },
  { id: 3, name: 'Pirelli Diablo Rosso III', category: 'Tyres', bike: 'Universal', price: '₹8,500', rating: 4.9, image: '/images/tyre.png' },
  { id: 4, name: 'Ohlins Rear Shock', category: 'Suspension', bike: 'Honda CBR', price: '₹22,000', rating: 5.0, image: '/images/suspension.png' },
];

const HERO_SLIDES = [
  { image: '/images/hero_brake.png', brand: 'BREMBO' },
  { image: '/images/exhaust.png', brand: 'AKRAPOVIC' },
  { image: '/images/suspension.png', brand: 'OHLINS' },
  { image: '/images/tyre.png', brand: 'PIRELLI' }
];

const Home = () => {
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="bg-[var(--color-dark-bg)] min-h-screen text-white pt-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Typography */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full text-center z-0 pointer-events-none opacity-5">
          <h1 className="text-[15vw] font-black tracking-tighter whitespace-nowrap text-white">SPARE.IN</h1>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="text-[var(--color-accent-orange)] font-bold tracking-widest uppercase mb-4 block">Premium Quality • Performance • Style</span>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter mb-6">
                FIND GENUINE <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent-orange)] to-[#FFB75E]">BIKE SPARES</span>
              </h1>
              <p className="text-[var(--color-text-secondary)] text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
                Elevate your ride with high-end, genuine spare parts for all Indian motorcycles. Precision engineered for maximum performance.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="bg-[var(--color-accent-orange)] hover:bg-[var(--color-accent-orange-hover)] text-white px-8 py-4 rounded-full font-bold text-lg transition-all glow-orange">
                  Shop Now
                </Link>
                <Link to="/brands" className="bg-transparent border-2 border-white/20 hover:border-[var(--color-accent-orange)] text-white px-8 py-4 rounded-full font-bold text-lg transition-all">
                  Explore Brands
                </Link>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative hidden lg:block h-[600px]"
            >
              <div className="absolute inset-0 bg-[var(--color-accent-orange)] rounded-full blur-[120px] opacity-20 animate-pulse"></div>
              {/* AI Generated Premium Part Carousel */}
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="relative w-full h-full flex items-center justify-center"
              >
                <AnimatePresence mode="wait">
                  <motion.div key={currentHeroIdx} className="absolute inset-0 flex items-center justify-center">
                    <motion.img 
                      initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.9 }}
                      animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                      exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                      src={HERO_SLIDES[currentHeroIdx].image} 
                      alt={HERO_SLIDES[currentHeroIdx].brand} 
                      className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(255,140,0,0.3)] rounded-[3rem]"
                    />
                    
                    {/* Floating Brand Name Badge */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="absolute bottom-10 right-10 bg-black/60 backdrop-blur-xl border border-[var(--color-accent-orange)]/40 px-6 py-3 rounded-2xl shadow-[0_10px_30px_rgba(255,140,0,0.15)]"
                    >
                      <p className="text-[10px] text-[var(--color-accent-orange)] uppercase tracking-widest font-bold mb-0.5">Featured Brand</p>
                      <p className="text-2xl font-black text-white tracking-widest uppercase">{HERO_SLIDES[currentHeroIdx].brand}</p>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED BRANDS STRIP */}
      <div className="w-full bg-[var(--color-dark-surface)] border-y border-white/5 py-8 overflow-hidden relative flex">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex space-x-16 px-8 whitespace-nowrap min-w-max"
        >
          {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, i) => (
            <span key={i} className="text-2xl md:text-4xl font-black text-white/30 hover:text-white transition-colors cursor-pointer uppercase tracking-widest">
              {brand}
            </span>
          ))}
        </motion.div>
      </div>

      {/* 3. POPULAR PRODUCTS (Sneaker Style) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black tracking-tighter mb-2">HOT RELEASES</h2>
            <p className="text-[var(--color-text-muted)]">Premium parts trending this week.</p>
          </div>
          <Link to="/products" className="text-[var(--color-accent-orange)] font-bold hover:underline">View All &rarr;</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map(product => (
            <div key={product.id} className="luxury-card rounded-3xl p-5 relative group cursor-pointer">
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-[var(--color-dark-bg)] text-xs font-bold px-3 py-1 rounded-full border border-white/10 uppercase tracking-wider">{product.category}</span>
              </div>
              <button className="absolute top-4 right-4 z-10 text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">
                <FaHeart className="text-xl" />
              </button>

              {/* Image */}
              <div className="h-48 w-full mb-6 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center p-4">
                 <div className="absolute inset-0 bg-[var(--color-accent-orange)] opacity-0 group-hover:opacity-10 blur-xl transition-opacity"></div>
                 {/* Placeholder for parts */}
                 <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-screen opacity-50 group-hover:scale-110 transition-transform duration-500" />
              </div>

              {/* Info */}
              <div>
                <p className="text-xs text-[var(--color-accent-orange)] font-bold mb-1 uppercase tracking-widest">{product.bike}</p>
                <h3 className="text-lg font-bold mb-2 leading-tight">{product.name}</h3>
                
                <div className="flex justify-between items-end mt-4">
                  <div>
                    <div className="flex text-yellow-500 text-xs mb-1">
                      <FaStar/><FaStar/><FaStar/><FaStar/><FaStar/>
                    </div>
                    <p className="text-xl font-black">{product.price}</p>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:bg-[var(--color-accent-orange)] hover:text-white transition-colors">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. AI CAMERA SCANNER */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto luxury-card rounded-[3rem] p-8 md:p-16 relative overflow-hidden border border-[var(--color-accent-orange)]/30 glow-orange">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-accent-orange)] blur-[150px] opacity-20 pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <span className="text-[var(--color-accent-orange)] font-bold tracking-widest uppercase mb-4 block flex items-center gap-2">
                <FaCamera /> AI Powered
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6">DON'T KNOW THE PART NAME?</h2>
              <p className="text-[var(--color-text-secondary)] text-lg mb-8">
                Simply upload a photo of your damaged bike part. Our cutting-edge AI vision model will instantly identify it and find exactly what you need in our inventory.
              </p>
              <button className="bg-white text-black hover:bg-[var(--color-accent-orange)] hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-3">
                <FaCamera className="text-xl" /> Scan Part Now
              </button>
            </div>
            
            <div className="relative flex justify-center">
               <div className="w-64 h-80 rounded-3xl border-2 border-dashed border-[var(--color-accent-orange)]/50 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm relative">
                  <div className="absolute w-full h-1 bg-[var(--color-accent-orange)] top-10 animate-ping opacity-50 shadow-[0_0_20px_#FF8C00]"></div>
                  <FaCamera className="text-6xl text-[var(--color-accent-orange)] mb-4 opacity-80" />
                  <p className="text-sm font-bold text-[var(--color-text-muted)] text-center px-4">Drop image here<br/>to scan</p>
               </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
