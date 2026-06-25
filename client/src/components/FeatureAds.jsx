import { motion } from 'framer-motion';
import { FiTruck, FiShield, FiRefreshCw, FiHeadphones } from 'react-icons/fi';

const features = [
  {
    title: 'Fast & Free Delivery',
    description: 'On all orders above ₹999 across India',
    icon: FiTruck,
    color: 'from-blue-400 to-[#00C8FF]',
    shadow: 'shadow-[0_10px_30px_-10px_rgba(0,200,255,0.6)]'
  },
  {
    title: '100% Genuine Parts',
    description: 'Sourced directly from official OEMs',
    icon: FiShield,
    color: 'from-indigo-400 to-[#1E2A78]',
    shadow: 'shadow-[0_10px_30px_-10px_rgba(30,42,120,0.6)]'
  },
  {
    title: '10-Day Easy Returns',
    description: 'No questions asked return policy',
    icon: FiRefreshCw,
    color: 'from-orange-400 to-[#FB641B]',
    shadow: 'shadow-[0_10px_30px_-10px_rgba(251,100,27,0.6)]'
  },
  {
    title: '24/7 Expert Support',
    description: 'Get help from expert mechanics',
    icon: FiHeadphones,
    color: 'from-emerald-400 to-teal-500',
    shadow: 'shadow-[0_10px_30px_-10px_rgba(20,184,166,0.6)]'
  }
];

const FeatureAds = () => {
  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -8 }}
              className="flex items-center gap-5 p-6 rounded-2xl bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.06)] transition-all duration-300 group cursor-pointer"
            >
              <div className={`w-16 h-16 shrink-0 rounded-xl bg-gradient-to-br ${feature.color} ${feature.shadow} flex items-center justify-center text-white transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                <feature.icon className="text-3xl" />
              </div>
              <div>
                <h3 className="font-poppins font-bold text-gray-800 text-[15px] mb-1 group-hover:text-[#1E2A78] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-[13px] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureAds;
