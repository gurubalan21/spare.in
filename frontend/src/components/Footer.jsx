import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[var(--color-dark-bg)] border-t border-white/5 pt-20 pb-10 mt-auto z-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <span className="text-3xl font-black text-white tracking-tighter">
                Spare<span className="text-[var(--color-accent-orange)]">.in</span>
              </span>
            </Link>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-8">
              India's smart automobile spare parts marketplace. Providing premium quality parts for all major bike and car brands with fast delivery and genuine warranty.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-orange)] hover:text-white hover:shadow-[0_0_15px_rgba(255,140,0,0.4)] transition-all duration-300"><FaFacebookF /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-orange)] hover:text-white hover:shadow-[0_0_15px_rgba(255,140,0,0.4)] transition-all duration-300"><FaTwitter /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-orange)] hover:text-white hover:shadow-[0_0_15px_rgba(255,140,0,0.4)] transition-all duration-300"><FaInstagram /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--color-dark-card)] flex items-center justify-center text-[var(--color-text-secondary)] hover:bg-[var(--color-accent-orange)] hover:text-white hover:shadow-[0_0_15px_rgba(255,140,0,0.4)] transition-all duration-300"><FaYoutube /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/about" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">About Us</Link></li>
              <li><Link to="/categories" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">All Categories</Link></li>
              <li><Link to="/offers" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">Special Offers</Link></li>
              <li><Link to="/orders" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">Track Order</Link></li>
              <li><Link to="/ai-scanner" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">AI Part Scanner</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-widest">Legal</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/privacy" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/refund" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">Refund Policy</Link></li>
              <li><Link to="/shipping" className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-orange)] transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white text-sm font-bold mb-6 uppercase tracking-widest">Newsletter</h3>
            <p className="text-[var(--color-text-muted)] text-sm mb-6 leading-relaxed">Subscribe for early access to drops and exclusive offers.</p>
            <form className="flex flex-col space-y-3 relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-[var(--color-dark-card)] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all w-full"
                required
              />
              <button 
                type="submit" 
                className="absolute right-1 top-1 bottom-1 bg-[var(--color-accent-orange)] hover:bg-[var(--color-accent-orange-hover)] text-white font-bold px-6 rounded-lg transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[var(--color-text-muted)] text-sm font-medium">
            &copy; {new Date().getFullYear()} Spare.in. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-4 items-center">
            <span className="text-xs text-[var(--color-text-muted)] font-bold uppercase tracking-widest">Secure Payments</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
