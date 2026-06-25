import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiUser, FiShoppingCart, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { BsBagCheckFill } from 'react-icons/bs';
import { FaMotorcycle, FaCar, FaCogs, FaBolt, FaCamera, FaShoppingBasket } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    { name: 'All', icon: <BsBagCheckFill className="text-primary text-lg" />, active: true },
    { name: 'Bikes', icon: <FaMotorcycle className="text-gray-500 text-lg" /> },
    { name: 'Cars', icon: <FaCar className="text-gray-500 text-lg" /> },
    { name: 'Engine', icon: <FaCogs className="text-gray-500 text-lg" /> },
    { name: 'Electrical', icon: <FaBolt className="text-gray-500 text-lg" /> },
    { name: 'Studio', icon: <FaCamera className="text-gray-500 text-lg" /> },
    { name: 'Accessories', icon: <FaShoppingBasket className="text-gray-500 text-lg" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 text-gray-800 font-sans shadow-sm flex flex-col">
      {/* Top Bar */}
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between gap-6">
        
        {/* Left: Logo & Location */}
        <div className="flex items-center h-full gap-6 shrink-0">
          <Link to="/" className="flex items-center text-3xl font-extrabold tracking-tighter text-primary">
            spare.in
          </Link>
          
          <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded">
            <span className="text-sm font-medium text-gray-700">Select Location</span>
            <FiChevronDown className="text-gray-500" />
          </div>
        </div>

        {/* Middle: Search Bar */}
        <div className="hidden md:flex relative w-full max-w-2xl bg-white border border-gray-300 rounded-lg flex-grow transition-all overflow-hidden h-11">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400 text-xl" />
          </div>
          <input 
            type="text" 
            placeholder="Search for &quot;engine oil&quot;" 
            className="w-full pl-12 pr-4 py-2 bg-transparent text-[15px] text-gray-800 focus:outline-none placeholder-gray-400 font-medium"
          />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-8 shrink-0">
          <Link to="/login" className="hidden sm:flex flex-col items-center text-gray-600 hover:text-primary transition-colors cursor-pointer">
            <FiUser className="text-[22px] mb-1 stroke-2" />
            <span className="text-[12px] font-semibold">Login</span>
          </Link>

          <Link to="/cart" className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors cursor-pointer relative">
            <div className="relative">
              <FiShoppingCart className="text-[22px] mb-1 stroke-2" />
              <span className="absolute -top-1.5 -right-2 bg-secondary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white box-content">2</span>
            </div>
            <span className="text-[12px] font-semibold hidden sm:block">Cart</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-2xl text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Bottom Bar: Categories */}
      <div className="hidden md:block container mx-auto px-4 lg:px-8 border-t border-gray-100">
        <div className="flex items-center gap-8 overflow-x-auto hide-scrollbar h-14">
          {categories.map((cat, index) => (
            <Link 
              key={index} 
              to="/products" 
              className={`flex items-center gap-2 h-full border-b-2 transition-colors shrink-0 ${cat.active ? 'border-primary text-primary' : 'border-transparent text-gray-600 hover:text-primary'}`}
            >
              {cat.icon}
              <span className={`text-[15px] font-medium ${cat.active ? 'font-bold' : ''}`}>{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4 shadow-inner">
          <div className="flex w-full bg-gray-50 border border-gray-200 rounded-lg overflow-hidden h-11">
            <div className="pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400 text-lg" />
            </div>
            <input type="text" placeholder="Search for products..." className="w-full px-3 py-2 bg-transparent text-sm text-gray-800 focus:outline-none" />
          </div>
          <nav className="flex flex-col gap-4 text-sm font-medium text-gray-700">
            <div className="flex items-center gap-2 text-primary font-bold">
              <span className="text-gray-800">Location:</span> Select Location <FiChevronDown />
            </div>
            <hr className="border-gray-100" />
            {categories.map((cat, index) => (
              <Link key={index} to="/products" className="flex items-center gap-3 hover:text-primary text-[15px]">
                {cat.icon}
                <span className={cat.active ? 'text-primary font-bold' : ''}>{cat.name}</span>
              </Link>
            ))}
            <hr className="border-gray-100" />
            <Link to="/login" className="hover:text-primary flex items-center gap-2 font-bold text-primary">
              <FiUser className="text-lg" /> LOGIN / SIGNUP
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
