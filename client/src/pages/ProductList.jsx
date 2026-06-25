import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiFilter, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ProductList = () => {
  const [products] = useState([
    {
      id: 1,
      name: 'Premium Ventilated Brake Disc Caliper',
      price: 1299,
      mrp: 1899,
      image: 'https://images.unsplash.com/photo-1620882813824-34351336c7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      rating: 4.5,
      reviews: 124,
      isBestSeller: true
    },
    {
      id: 2,
      name: 'High-Performance Spark Plug Set',
      price: 450,
      mrp: 600,
      image: 'https://cdn-icons-png.flaticon.com/512/3255/3255642.png',
      rating: 4.8,
      reviews: 312,
      isBestSeller: false
    },
    {
      id: 3,
      name: 'Sports Bike Headlight Assembly',
      price: 3499,
      mrp: 4500,
      image: 'https://cdn-icons-png.flaticon.com/512/3255/3255630.png',
      rating: 4.2,
      reviews: 89,
      isBestSeller: false
    },
    {
      id: 4,
      name: 'Heavy Duty Chain Sprocket Kit',
      price: 1850,
      mrp: 2200,
      image: 'https://cdn-icons-png.flaticon.com/512/2858/2858485.png',
      rating: 4.7,
      reviews: 405,
      isBestSeller: true
    },
    {
      id: 5,
      name: 'Racing Exhaust Silencer',
      price: 5200,
      mrp: 6500,
      image: 'https://cdn-icons-png.flaticon.com/512/3255/3255627.png',
      rating: 4.9,
      reviews: 210,
      isBestSeller: true
    },
    {
      id: 6,
      name: 'Digital Speedometer Console',
      price: 2800,
      mrp: 3500,
      image: 'https://cdn-icons-png.flaticon.com/512/3033/3033282.png',
      rating: 4.1,
      reviews: 45,
      isBestSeller: false
    }
  ]);

  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <Helmet>
        <title>All Spare Parts - Spare.in</title>
      </Helmet>

      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6 font-poppins">
          Home / <span className="text-[#1E2A78] font-medium">All Spare Parts</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center gap-2 mb-6 border-b pb-4">
                <FiFilter className="text-[#00C8FF] text-xl" />
                <h3 className="font-poppins font-bold text-gray-800 text-lg">Filters</h3>
              </div>

              {/* Vehicle Type */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700 mb-3">Vehicle Type</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" defaultChecked /> Bikes</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> Cars</label>
                </div>
              </div>

              {/* Bike Models */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700 mb-3">Bike Models</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> Yamaha R15 V3</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> RE Classic 350</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> Bajaj Pulsar</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> KTM Duke 200</label>
                </div>
              </div>

              {/* Spare Modules */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700 mb-3">Spare Modules</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> Engine Parts</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" defaultChecked /> Brake & Clutch</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> Electricals</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> Body Parts</label>
                  <label className="flex items-center gap-2 cursor-pointer hover:text-[#00C8FF]"><input type="checkbox" className="rounded text-[#00C8FF]" /> Suspensions</label>
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700 mb-3">Price</h4>
                <input type="range" className="w-full accent-[#00C8FF]" min="0" max="10000" />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>₹0</span>
                  <span>₹10,000+</span>
                </div>
              </div>
              
              <button className="w-full bg-[#1E2A78] text-white py-2 rounded-lg font-medium hover:bg-[#00C8FF] transition-colors">
                Apply Filters
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="w-full lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-poppins font-bold text-gray-800">Brake & Clutch Parts</h1>
              <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-[#00C8FF]">
                <option>Sort by: Popularity</option>
                <option>Sort by: Price (Low to High)</option>
                <option>Sort by: Price (High to Low)</option>
                <option>Sort by: Newest Arrivals</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <motion.div 
                  key={product.id}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-xl shadow-sm hover:shadow-[0_8px_30px_rgba(0,200,255,0.15)] border border-gray-100 overflow-hidden group transition-all"
                >
                  <div className="relative h-56 bg-gray-50 p-6 flex items-center justify-center overflow-hidden">
                    {product.isBestSeller && (
                      <div className="absolute top-3 left-3 bg-[#1E2A78] text-white text-[10px] px-2 py-1 rounded font-bold tracking-wider uppercase z-10">
                        Best Seller
                      </div>
                    )}
                    <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 shadow-sm z-10 transition-colors">
                      <FiHeart />
                    </button>
                    <Link to={`/product/${product.id}`}>
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="max-h-full mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                      />
                    </Link>
                  </div>
                  
                  <div className="p-5">
                    <div className="flex items-center gap-1 text-yellow-400 text-sm mb-2">
                      <span>★</span><span>★</span><span>★</span><span>★</span><span className={product.rating >= 4.5 ? "text-yellow-400" : "text-gray-300"}>★</span>
                      <span className="text-gray-400 text-xs ml-1">({product.reviews})</span>
                    </div>
                    
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-poppins font-semibold text-gray-800 text-base mb-1 line-clamp-2 group-hover:text-[#00C8FF] transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    
                    <div className="flex items-center gap-2 mt-3 mb-4">
                      <span className="text-xl font-bold text-[#1E2A78]">₹{product.price}</span>
                      <span className="text-sm text-gray-400 line-through">₹{product.mrp}</span>
                      <span className="text-xs text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded">
                        {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
                      </span>
                    </div>
                    
                    <button className="w-full bg-white border-2 border-[#1E2A78] text-[#1E2A78] py-2 rounded-lg font-semibold flex items-center justify-center gap-2 group-hover:bg-[#1E2A78] group-hover:text-white transition-colors">
                      <FiShoppingCart /> Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-10">
              <div className="flex gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-500 hover:border-[#00C8FF] hover:text-[#00C8FF] transition-colors">←</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#00C8FF] bg-[#00C8FF] text-white font-medium">1</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 hover:border-[#00C8FF] hover:text-[#00C8FF] font-medium transition-colors">2</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 hover:border-[#00C8FF] hover:text-[#00C8FF] font-medium transition-colors">3</button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-500 hover:border-[#00C8FF] hover:text-[#00C8FF] transition-colors">→</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductList;
