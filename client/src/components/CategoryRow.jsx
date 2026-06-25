import { Link } from 'react-router-dom';
import { FiChevronRight, FiStar } from 'react-icons/fi';

const CategoryRow = ({ id, title, items }) => {
  return (
    <section id={id} className="py-8 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-extrabold text-gray-900">{title}</h2>
          <Link to="/products" className="text-secondary font-bold text-sm hover:underline flex items-center">
            See All <FiChevronRight />
          </Link>
        </div>

        <div className="flex overflow-x-auto hide-scrollbar snap-x gap-4 pb-4">
          {items.map((item, index) => (
            <div key={index} className="flex-none w-[160px] sm:w-[180px] snap-start relative group">
              {/* Image Container */}
              <Link to={`/product/${index}`} className="block relative w-full h-[160px] sm:h-[180px] bg-white border border-gray-100 rounded-xl overflow-hidden mb-3 p-4 group-hover:border-gray-200 transition-colors">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                />
                {/* Discount Tag */}
                <div className="absolute top-0 left-0 bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-br-lg z-10">
                  15% OFF
                </div>
              </Link>
              
              {/* Add Button - Absolute Positioned over image */}
              <div className="absolute right-2 top-[140px] sm:top-[160px] z-10">
                 <button className="bg-white text-secondary border border-secondary font-extrabold text-sm px-5 py-1.5 rounded shadow-sm hover:bg-secondary hover:text-white transition-colors">
                   ADD
                 </button>
              </div>

              {/* Product Info */}
              <Link to={`/product/${index}`} className="block px-1">
                <div className="flex items-baseline gap-1 mb-0.5">
                  <span className="text-[15px] font-bold text-gray-900">₹210</span>
                  <span className="text-[11px] text-gray-500 line-through">₹249</span>
                </div>
                
                <h3 className="text-gray-800 text-[13px] font-semibold leading-snug line-clamp-2 mb-1 group-hover:text-primary transition-colors h-[38px]">
                  {item.name}
                </h3>
                
                <p className="text-gray-500 text-[11px] mb-2">1 unit</p>
                
                {/* Rating */}
                <div className="flex items-center gap-1 text-[11px]">
                  <FiStar className="text-[#10B981] fill-[#10B981]" />
                  <span className="font-semibold text-gray-700">4.8</span>
                  <span className="text-gray-400">(2.4k)</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryRow;
