import { Link } from 'react-router-dom';

const categories = [
  { name: 'Spare Parts', image: 'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?auto=format&fit=crop&w=150&q=80' },
  { name: 'Engine Oil', image: 'https://images.unsplash.com/photo-1620054921473-b31a396263fc?auto=format&fit=crop&w=150&q=80' },
  { name: 'Car Care', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=150&q=80' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=150&q=80' },
  { name: 'Tyres & Alloys', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=150&q=80' },
  { name: 'Batteries', image: 'https://images.unsplash.com/photo-1582211603527-7f8e8f8bdcd4?auto=format&fit=crop&w=150&q=80' },
  { name: 'Helmets', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=150&q=80' },
  { name: 'Riding Gear', image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=150&q=80' },
  { name: 'Cleaning', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=150&q=80' },
  { name: 'Performance', image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=150&q=80' },
];

const ZeptoCategories = () => {
  return (
    <section className="py-6 bg-white overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex gap-4 sm:gap-6 overflow-x-auto hide-scrollbar snap-x pb-4">
          {categories.map((cat, index) => (
            <Link key={index} to="/products" className="flex flex-col items-center gap-3 shrink-0 snap-start w-[80px] sm:w-[90px] group">
              <div className="w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] bg-[#F5F5F6] rounded-2xl overflow-hidden group-hover:shadow-md transition-all">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                />
              </div>
              <span className="text-[12px] font-semibold text-center text-gray-800 leading-tight mt-1">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ZeptoCategories;
