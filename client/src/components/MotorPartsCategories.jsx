import { Link } from 'react-router-dom';

const categories = [
  { name: 'Turbocharger', image: 'https://images.unsplash.com/photo-1600705608674-67d7100e1cc2?auto=format&fit=crop&w=300&q=80' },
  { name: 'Turbo Core', image: 'https://images.unsplash.com/photo-1590216738596-f9e42226a27e?auto=format&fit=crop&w=300&q=80' },
  { name: 'Actuator', image: 'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?auto=format&fit=crop&w=300&q=80' },
  { name: 'AC Vent', image: 'https://images.unsplash.com/photo-1616789725842-8e12d6a575a6?auto=format&fit=crop&w=300&q=80' },
  { name: 'Door Handles', image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=300&q=80' },
  { name: 'Interior Parts', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=300&q=80' },
  { name: 'Suspension', image: 'https://images.unsplash.com/photo-1517554580327-14207963d763?auto=format&fit=crop&w=300&q=80' },
  { name: 'Engine Components', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80' },
  { name: 'Compressor', image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=300&q=80' },
  { name: 'Brake Pads', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=300&q=80' },
  { name: 'Exhaust', image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&w=300&q=80' },
  { name: 'Clutch Sets', image: 'https://images.unsplash.com/photo-1620054921473-b31a396263fc?auto=format&fit=crop&w=300&q=80' }
];

const MotorPartsCategories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <h2 className="text-3xl font-medium text-center text-[#222222] mb-12">
          Explore all our Categories
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <Link 
              key={index} 
              to="/products"
              className="group flex flex-col items-center cursor-pointer"
            >
              <div className="w-full aspect-square border border-gray-200 bg-white flex items-center justify-center p-4 mb-4 transition-all duration-300 group-hover:border-teal-700 group-hover:shadow-lg">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-[#0e7490] text-sm md:text-base font-medium text-center">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MotorPartsCategories;
