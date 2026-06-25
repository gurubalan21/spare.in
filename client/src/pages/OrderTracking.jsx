import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiPackage, FiTruck, FiCheckCircle, FiSearch } from 'react-icons/fi';

const OrderTracking = () => {
  const [orderId, setOrderId] = useState('');
  const [trackingData, setTrackingData] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderId) return;
    
    // Mock tracking data
    setTrackingData({
      id: orderId,
      status: 'Shipped', // Processing, Shipped, OutForDelivery, Delivered
      date: '12 May 2026',
      items: [
        { name: 'Premium Ventilated Brake Disc Caliper', qty: 1 }
      ],
      steps: [
        { title: 'Order Placed', date: '12 May, 10:30 AM', completed: true },
        { title: 'Processing', date: '12 May, 02:15 PM', completed: true },
        { title: 'Shipped', date: '13 May, 09:00 AM', completed: true },
        { title: 'Out for Delivery', date: 'Estimated: 15 May', completed: false },
        { title: 'Delivered', date: 'Estimated: 15 May', completed: false }
      ]
    });
  };

  return (
    <div className="bg-gray-50 py-16 min-h-[70vh]">
      <Helmet>
        <title>Track Order - Spare.in</title>
      </Helmet>

      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-poppins font-bold text-[#1E2A78] mb-4">Track Your Order</h1>
          <p className="text-gray-600">Enter your order ID below to get real-time tracking updates.</p>
        </div>

        <form onSubmit={handleTrack} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row gap-4 mb-12 relative z-10">
          <input 
            type="text" 
            placeholder="e.g. SPIN-2026-8891" 
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            className="flex-grow px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#00C8FF] text-lg transition-colors"
          />
          <button type="submit" className="bg-[#1E2A78] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#00C8FF] hover:shadow-[0_0_15px_rgba(0,200,255,0.4)] transition-all flex items-center justify-center gap-2 text-lg">
            <FiSearch /> Track
          </button>
        </form>

        {trackingData && (
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-6 mb-8 gap-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Order ID</p>
                <h3 className="text-xl font-bold text-gray-800">{trackingData.id}</h3>
              </div>
              <div className="text-left md:text-right">
                <p className="text-sm text-gray-500 font-medium">Estimated Delivery</p>
                <h3 className="text-xl font-bold text-[#00C8FF]">15 May 2026</h3>
              </div>
            </div>

            {/* Tracking Stepper */}
            <div className="relative mb-12 px-4">
              {/* Connecting Line */}
              <div className="absolute left-[31px] md:left-10 top-0 bottom-0 w-1 bg-gray-200 z-0"></div>
              
              <div className="space-y-8 relative z-10">
                {trackingData.steps.map((step, index) => (
                  <div key={index} className="flex gap-6 md:gap-8 items-start">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 flex-shrink-0 bg-white
                      ${step.completed ? 'border-[#00C8FF] text-[#00C8FF]' : 'border-gray-300 text-gray-300'}`}
                    >
                      {index === 0 && <FiPackage className="text-xl" />}
                      {index > 0 && index < trackingData.steps.length - 1 && <FiTruck className="text-xl" />}
                      {index === trackingData.steps.length - 1 && <FiCheckCircle className="text-xl" />}
                    </div>
                    <div className="pt-2">
                      <h4 className={`text-lg font-bold font-poppins ${step.completed ? 'text-gray-800' : 'text-gray-400'}`}>
                        {step.title}
                      </h4>
                      <p className={`text-sm ${step.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                        {step.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h4 className="font-semibold text-gray-800 mb-4">Items in this shipment</h4>
              {trackingData.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded flex items-center justify-center border">
                    <FiPackage className="text-gray-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{item.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;
