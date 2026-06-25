import { Link } from 'react-router-dom';

import heroLogo from '../assets/brands/hero.svg';
import bajajLogo from '../assets/brands/bajaj.svg';
import hondaLogo from '../assets/brands/honda.svg';
import tvsLogo from '../assets/brands/tvs.svg';
import royalEnfieldLogo from '../assets/brands/royalenfield.svg';
import mahindraLogo from '../assets/brands/mahindra.svg';
import suzukiLogo from '../assets/brands/suzuki.svg';
import ktmLogo from '../assets/brands/ktm.svg';

const brands = [
  { name: 'Hero', image: heroLogo },
  { name: 'Bajaj', image: bajajLogo },
  { name: 'Honda', image: hondaLogo },
  { name: 'TVS', image: tvsLogo },
  { name: 'Royal Enfield', image: royalEnfieldLogo },
  { name: 'Mahindra', image: mahindraLogo },
  { name: 'Suzuki', image: suzukiLogo },
  { name: 'KTM', image: ktmLogo },
];

const ZeptoBrands = () => {
  return (
    <section className="py-2 bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex gap-4 sm:gap-6 overflow-x-auto hide-scrollbar snap-x pb-4 pt-2">
          {brands.map((brand, index) => (
            <Link key={index} to="/products" className="flex flex-col items-center shrink-0 snap-start group">
              <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-white border border-gray-200 rounded-full flex items-center justify-center p-3 sm:p-4 group-hover:shadow-md transition-shadow">
                <img 
                  src={brand.image} 
                  alt={brand.name} 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ZeptoBrands;
