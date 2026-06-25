import { Link } from 'react-router-dom';
import { FiInstagram, FiTwitter, FiFacebook, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white pt-12 pb-8 border-t border-gray-100">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Categories Section */}
        <div className="mb-12">
          <h3 className="font-extrabold text-gray-900 mb-6 text-lg">Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-4">
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Motorcycles</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Scooters</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Engine Parts</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Transmission</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Electricals</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Body & Frame</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Consumables</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Car Exteriors</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Car Interiors</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Lighting & LEDs</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Car Maintenance</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Brake Systems</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Suspension</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Filters</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Batteries</Link>
          </div>
        </div>

        <div className="border-t border-gray-100 mb-10"></div>

        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          
          {/* Logo & Social */}
          <div className="w-full md:w-1/4">
            <h2 className="text-3xl font-extrabold text-[#FF2E63] tracking-tighter mb-4">
              spare.in
            </h2>
            <div className="flex gap-4 mb-6">
              <Link to="#" className="text-gray-500 hover:text-gray-900 transition-colors"><FiInstagram className="text-xl" /></Link>
              <Link to="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.965h-1.853z"></path>
                </svg>
              </Link>
              <Link to="#" className="text-gray-500 hover:text-gray-900 transition-colors"><FiFacebook className="text-xl" /></Link>
              <Link to="#" className="text-gray-500 hover:text-gray-900 transition-colors"><FiLinkedin className="text-xl" /></Link>
            </div>
            <p className="text-[11px] text-gray-400 font-medium mb-1">
              © Spare.in Marketplace Private Limited
            </p>
            <p className="text-[11px] text-gray-400 font-medium">
              fssai lic no : 11224999000872
            </p>
          </div>

          {/* Middle Links 1 */}
          <div className="w-full md:w-1/5 flex flex-col gap-4">
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Home</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Delivery Areas</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Careers</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Customer Support</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Press</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Spare.in Blog</Link>
          </div>

          {/* Middle Links 2 */}
          <div className="w-full md:w-1/5 flex flex-col gap-4">
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Privacy Policy</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Terms of Use</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Responsible Disclosure Policy</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Sell on Spare.in</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Deliver with Spare.in</Link>
            <Link to="#" className="text-[13px] text-gray-800 font-semibold hover:text-primary">Franchise with Spare.in</Link>
          </div>

          {/* Download App */}
          <div className="w-full md:w-1/4">
            <h3 className="text-[13px] font-semibold text-gray-800 mb-4">Download App</h3>
            <div className="flex flex-col gap-3">
              <button className="flex items-center gap-2 border border-gray-200 rounded-lg py-2 px-4 hover:bg-gray-50 transition-colors w-full sm:w-48">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Play_Arrow_logo.svg" alt="Play Store" className="w-5 h-5" />
                <span className="text-[13px] font-semibold text-gray-800">Get it on play store</span>
              </button>
              <button className="flex items-center gap-2 border border-gray-200 rounded-lg py-2 px-4 hover:bg-gray-50 transition-colors w-full sm:w-48">
                <svg className="w-5 h-5 text-gray-900" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78 1.18-.19 2.24-.86 3.4-.82 1.48.06 2.65.65 3.39 1.76-2.92 1.63-2.42 5.56.34 6.64-1.12 1.76-2.18 3.58-2.21 4.61zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <span className="text-[13px] font-semibold text-gray-800">Get it on app store</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
