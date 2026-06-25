import { FiTruck, FiSmartphone, FiMessageCircle, FiCreditCard } from 'react-icons/fi';

const features = [
  {
    icon: <FiTruck size={42} strokeWidth={1} className="text-[#0e7490]" />,
    title: 'Free India Delivery',
    subtitle: 'Free delivery for all Indian customers'
  },
  {
    icon: <FiSmartphone size={42} strokeWidth={1} className="text-[#0e7490]" />,
    title: 'Give Us A Call',
    subtitle: '+91 8377891568'
  },
  {
    icon: <FiMessageCircle size={42} strokeWidth={1} className="text-[#0e7490]" />,
    title: 'Chat With Us',
    subtitle: 'We offer 24-hour chat support'
  },
  {
    icon: <FiCreditCard size={42} strokeWidth={1} className="text-[#0e7490]" />,
    title: 'Payments',
    subtitle: 'All transactions are secure and encrypted'
  }
];

const FeatureIcons = () => {
  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center px-4">
              <div className="mb-6">
                {feature.icon}
              </div>
              <h3 className="text-lg font-normal text-[#222222] mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureIcons;
