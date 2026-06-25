import { Link } from 'react-router-dom';

import yamahaLogo from '../assets/brands/yamaha.svg';
import hondaLogo from '../assets/brands/honda.svg';
import royalEnfieldLogo from '../assets/brands/royalenfield.svg';
import bajajLogo from '../assets/brands/bajaj.svg';
import ktmLogo from '../assets/brands/ktm.svg';
import tvsLogo from '../assets/brands/tvs.svg';

const globalBrands = [
  {
    image: yamahaLogo,
    title: 'Sporty Fits',
    offer: 'UP TO 40% OFF',
    brand: 'YAMAHA RACING'
  },
  {
    image: hondaLogo,
    title: 'Everyday Go-To Finds',
    offer: 'MIN. 50% OFF',
    brand: 'HONDA'
  },
  {
    image: royalEnfieldLogo,
    title: 'Cool Cruisers',
    offer: 'FLAT 40% OFF',
    brand: 'ROYAL ENFIELD'
  },
  {
    image: bajajLogo,
    title: 'Easy-Going Styles',
    offer: 'MIN. 40% OFF',
    brand: 'BAJAJ'
  },
  {
    image: ktmLogo,
    title: 'Trend Forward',
    offer: 'FLAT 40% OFF',
    brand: 'KTM'
  },
  {
    image: tvsLogo,
    title: 'Track Ready',
    offer: 'MIN 30% OFF',
    brand: 'TVS RACING'
  }
];

const BrandSection = () => {
  return (
    <section className="pt-16 pb-8 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-[28px] font-bold text-[#3E4152] mb-10 tracking-[3px] uppercase">
          GRAND GLOBAL BRANDS
        </h2>

        <div className="flex w-full overflow-x-auto snap-x snap-mandatory hide-scrollbar">
          {globalBrands.map((brand, index) => (
            <Link to="/products" key={index} className="flex-none w-[100vw] sm:w-[50vw] md:w-[33.33vw] lg:w-[16.666vw] relative group cursor-pointer snap-start">
              <div className="h-[400px] w-full relative overflow-hidden bg-gray-50 flex items-center justify-center">
                <img 
                  src={brand.image} 
                  alt={brand.brand}
                  className="w-full h-full object-contain p-20 opacity-80 mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-4 left-0 w-full flex justify-center">
                   <div className="bg-white/90 px-3 py-1.5 backdrop-blur-sm shadow-sm">
                      <span className="text-[#282C3F] font-bold text-[10px] tracking-widest">{brand.brand}</span>
                   </div>
                </div>
              </div>
              <div className="pt-5 pb-8 text-center bg-white px-2">
                <p className="text-[#3E4152] text-[15px] font-medium mb-1 truncate">{brand.title}</p>
                <p className="text-[#282C3F] text-[18px] font-bold tracking-tight">{brand.offer}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandSection;
