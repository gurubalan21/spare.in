import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaShoppingCart, FaHeart, FaUserCircle, FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { totalItems } = useSelector(state => state.cart);
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Parts', path: '/parts' },
    { name: 'Categories', path: '/categories' },
    { name: 'Brands', path: '/brands' },
    { name: 'AI Scanner', path: '/ai-scanner' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl md:text-3xl font-black text-white tracking-tighter">
              Spare<span className="text-[var(--color-accent-orange)] group-hover:text-[var(--color-accent-orange-hover)] transition-colors">.in</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="text-sm font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] transition-colors relative group">
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-accent-orange)] transition-all duration-300 group-hover:w-full glow-orange"></span>
              </Link>
            ))}
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-sm mx-8 relative group">
             <input 
               type="text" 
               placeholder="Search spare parts..." 
               className="w-full bg-[var(--color-dark-card)] text-white placeholder-[var(--color-text-muted)] border border-white/5 rounded-full py-2 pl-5 pr-10 focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all glow-orange-border"
             />
             <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">
               <FaSearch />
             </button>
          </div>

          {/* Icons & Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link to="/wishlist" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] transition-colors relative">
               <FaHeart className="text-xl" />
            </Link>
            
            <Link to="/cart" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] transition-colors relative">
               <FaShoppingCart className="text-xl" />
               {totalItems > 0 && (
                 <motion.span 
                   initial={{ scale: 0 }} animate={{ scale: 1 }}
                   className="absolute -top-2 -right-2 bg-[var(--color-accent-orange)] text-white text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center glow-orange"
                 >
                   {totalItems}
                 </motion.span>
               )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                 <img src={user?.avatar || "https://ui-avatars.com/api/?name=User"} alt="Profile" className="w-9 h-9 rounded-full border-2 border-[var(--color-accent-orange)] shadow-[0_0_10px_rgba(255,140,0,0.3)]" />
                 <button onClick={handleLogout} className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] transition-colors flex items-center gap-2 text-sm font-bold">
                   <FaSignOutAlt /> Logout
                 </button>
              </div>
            ) : (
              <Link to="/login" className="bg-[var(--color-dark-card)] border border-white/10 text-white hover:border-[var(--color-accent-orange)] px-6 py-2 rounded-full font-bold transition-all duration-300 text-sm hover:shadow-[0_0_15px_rgba(255,140,0,0.3)]">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white focus:outline-none">
              {isMobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 w-full glass-nav border-b border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
               <div className="relative mb-6">
                 <input 
                   type="text" 
                   placeholder="Search..." 
                   className="w-full bg-[var(--color-dark-card)] text-white border border-white/10 rounded-xl py-3 px-4 focus:outline-none focus:border-[var(--color-accent-orange)]"
                 />
                 <FaSearch className="absolute right-4 top-4 text-[var(--color-text-muted)]" />
               </div>
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} className="block px-3 py-3 rounded-xl text-lg font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] hover:bg-[var(--color-dark-card)] transition-all">
                  {link.name}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-6 mt-4 flex justify-around">
                 <Link to="/wishlist" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] flex flex-col items-center">
                   <FaHeart className="text-2xl mb-2" />
                   <span className="text-xs font-bold">Wishlist</span>
                 </Link>
                 <Link to="/cart" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] flex flex-col items-center relative">
                   <FaShoppingCart className="text-2xl mb-2" />
                   <span className="text-xs font-bold">Cart ({totalItems})</span>
                 </Link>
                 {isAuthenticated ? (
                   <button onClick={handleLogout} className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] flex flex-col items-center">
                     <FaSignOutAlt className="text-2xl mb-2" />
                     <span className="text-xs font-bold">Logout</span>
                   </button>
                 ) : (
                   <Link to="/login" className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-orange)] flex flex-col items-center">
                     <FaUserCircle className="text-2xl mb-2" />
                     <span className="text-xs font-bold">Login</span>
                   </Link>
                 )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
