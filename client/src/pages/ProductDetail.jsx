import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiCheck, FiTruck, FiShield } from 'react-icons/fi';

const ProductDetail = () => {
  const [mainImage, setMainImage] = useState('https://images.unsplash.com/photo-1620882813824-34351336c7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'); // Generic part
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const images = [
    'https://images.unsplash.com/photo-1620882813824-34351336c7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1590240974415-373dbd63df47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1605333190899-7f37ccb8fc93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <div className="bg-gray-50 py-12">
      <Helmet>
        <title>Premium Brake Disc - Spare.in</title>
      </Helmet>

      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8 font-poppins">
          Home / Brake & Clutch / <span className="text-[#1E2A78] font-medium">Premium Brake Disc</span>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Image Gallery */}
            <div>
              <div className="bg-gray-100 rounded-xl mb-4 overflow-hidden h-[400px] flex items-center justify-center relative group">
                <img 
                  src={mainImage} 
                  alt="Product" 
                  className="max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500 cursor-zoom-in"
                />
              </div>
              <div className="flex gap-4">
                {images.map((img, i) => (
                  <div 
                    key={i} 
                    onClick={() => setMainImage(img)}
                    className={`w-24 h-24 bg-gray-100 rounded-lg overflow-hidden cursor-pointer border-2 transition-colors ${mainImage === img ? 'border-[#00C8FF]' : 'border-transparent'}`}
                  >
                    <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover mix-blend-multiply" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-6">
                <span className="bg-[#1E2A78] text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider font-semibold">Best Seller</span>
                <h1 className="text-3xl md:text-4xl font-poppins font-bold text-gray-900 mt-4 mb-2">Premium Ventilated Brake Disc Caliper</h1>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex text-yellow-400 text-lg">★★★★<span className="text-gray-300">★</span></div>
                  <span>(124 Reviews)</span>
                  <span className="text-green-600 flex items-center gap-1 font-medium"><FiCheck /> In Stock</span>
                </div>
                <div className="flex items-end gap-4 mb-6">
                  <span className="text-4xl font-bold text-[#1E2A78]">₹1,299</span>
                  <span className="text-xl text-gray-400 line-through mb-1">₹1,899</span>
                  <span className="text-green-600 font-semibold mb-1">(31% OFF)</span>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  High-performance ventilated brake disc designed for superior heat dissipation and immediate stopping power. Compatible with top sports bikes.
                </p>
              </div>

              {/* Delivery Check */}
              <div className="mb-8 bg-blue-50 p-4 rounded-xl border border-blue-100">
                <p className="text-sm font-semibold text-[#1E2A78] flex items-center gap-2 mb-3">
                  <FiTruck /> Check Delivery Date
                </p>
                <div className="flex">
                  <input type="text" placeholder="Enter Pincode" className="px-4 py-2 border border-gray-300 rounded-l-lg outline-none focus:border-[#00C8FF] w-48" />
                  <button className="bg-[#1E2A78] text-white px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-[#00C8FF] transition-colors">Check</button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-6 mb-8 mt-auto">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button className="px-4 py-2 text-gray-600 hover:text-[#00C8FF] text-xl" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span className="px-4 py-2 font-semibold border-x border-gray-300">{quantity}</span>
                  <button className="px-4 py-2 text-gray-600 hover:text-[#00C8FF] text-xl" onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-[#1E2A78] text-white py-3 px-6 rounded-lg font-bold flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(30,42,120,0.4)] transition-all"
                >
                  <FiShoppingCart /> Add to Cart
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-[#00C8FF] text-white py-3 px-6 rounded-lg font-bold hover:shadow-[0_0_15px_rgba(0,200,255,0.6)] transition-all"
                >
                  Buy Now
                </motion.button>

                <button className="w-12 h-12 border border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 transition-colors">
                  <FiHeart className="text-xl" />
                </button>
              </div>

              {/* Guarantees */}
              <div className="flex items-center gap-6 text-sm text-gray-500 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2"><FiShield className="text-[#00C8FF] text-lg" /> 1 Year Warranty</div>
                <div className="flex items-center gap-2"><FiCheck className="text-green-500 text-lg" /> 100% Genuine</div>
                <div className="flex items-center gap-2"><FiTruck className="text-[#1E2A78] text-lg" /> 7-Day Returns</div>
              </div>

            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-6">
          <div className="flex gap-8 border-b border-gray-200 mb-6">
            {['description', 'specifications', 'reviews'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-poppins font-medium capitalize relative ${activeTab === tab ? 'text-[#1E2A78]' : 'text-gray-400 hover:text-gray-700'}`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="underline" className="absolute bottom-0 left-0 w-full h-1 bg-[#00C8FF] rounded-t-full" />
                )}
              </button>
            ))}
          </div>
          
          <div className="text-gray-600 leading-relaxed min-h-[200px]">
            {activeTab === 'description' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <p>Enhance your vehicle's braking performance with our Premium Ventilated Brake Disc Caliper. Engineered from high-grade carbon composite materials, it ensures rapid heat dissipation, reducing brake fade even during aggressive riding or driving conditions.</p>
                <p className="mt-4">Designed as a direct OEM replacement for leading sports bike models, installation is seamless. Experience sharper, more responsive braking power exactly when you need it.</p>
              </motion.div>
            )}
            {activeTab === 'specifications' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <ul className="space-y-3">
                  <li className="grid grid-cols-3"><span className="font-semibold text-gray-800">Material</span><span>High-Carbon Alloy</span></li>
                  <li className="grid grid-cols-3"><span className="font-semibold text-gray-800">Diameter</span><span>320mm</span></li>
                  <li className="grid grid-cols-3"><span className="font-semibold text-gray-800">Compatibility</span><span>Yamaha R15, KTM Duke 390, Bajaj Dominar</span></li>
                  <li className="grid grid-cols-3"><span className="font-semibold text-gray-800">Weight</span><span>1.2 kg</span></li>
                </ul>
              </motion.div>
            )}
            {activeTab === 'reviews' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <div className="border-b border-gray-100 pb-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-800">Rahul Sharma</span>
                    <span className="text-yellow-400">★★★★★</span>
                  </div>
                  <p className="text-sm">Excellent bite! Fitted perfectly on my Duke 390. Braking feels much more confident now.</p>
                  <span className="text-xs text-gray-400 mt-2 block">Posted on 12 May, 2026</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
