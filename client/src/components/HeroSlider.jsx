import { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80',
    title: 'WIDE VARIETY',
    subtitle: 'USING OEM AND AFTERMARKET PRODUCTS IS A GOOD SOLUTION IF YOU ARE ON A BUDGET'
  },
  {
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=80',
    title: 'CHOOSE YOUR PARTS',
    subtitle: 'ONE DESTINATION FOR YOUR ALL NEEDS'
  },
  {
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80',
    title: 'PREMIUM PARTS',
    subtitle: 'ONLY RELIABLE PARTS FROM TRUSTED BRANDS'
  }
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[600px] overflow-hidden group">
      {/* Slides */}
      <div 
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full h-full flex-shrink-0 relative">
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 z-20 w-full px-12 md:px-24">
               <h1 className="text-white text-5xl md:text-6xl font-bold mb-4 tracking-wide">
                 {slide.title}
               </h1>
               <p className="text-white text-lg md:text-xl font-medium tracking-wider max-w-2xl">
                 {slide.subtitle}
               </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 text-white/70 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
      >
        <FiChevronLeft size={64} strokeWidth={1} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 text-white/70 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
      >
        <FiChevronRight size={64} strokeWidth={1} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all border border-white ${
              currentSlide === index ? 'bg-white scale-110' : 'bg-transparent'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
