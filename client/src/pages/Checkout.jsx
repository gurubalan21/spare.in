import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FiCheckCircle, FiPrinter, FiDownload } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success

  const handlePrint = () => {
    window.print();
  };

  // Mock order data for the receipt
  const orderData = {
    orderId: "SPIN-2026-8891",
    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
    paymentMethod: "Razorpay (Paid)",
    shippingAddress: {
      name: "John Doe",
      address: "123 Tech Park, Phase 1",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560100",
      phone: "+91 98765 43210"
    },
    items: [
      { name: "Yamaha R15 V3 Air Filter", qty: 2, price: 450, total: 900 },
      { name: "Yamaha MT-15 Chain Sprocket Kit", qty: 1, price: 1850, total: 1850 },
      { name: "High-Performance Spark Plug Set", qty: 4, price: 150, total: 600 }
    ],
    subtotal: 3350,
    discount: 300,
    shipping: 0,
    total: 3050
  };

  return (
    <div className="bg-gray-50 py-12 min-h-[70vh]">
      <Helmet>
        <title>Checkout - Spare.in</title>
      </Helmet>
      
      <div className="container mx-auto px-4 max-w-4xl">
        {step === 3 ? (
          <div className="max-w-3xl mx-auto">
            {/* Success Message Header */}
            <div className="text-center mb-8 print:hidden">
              <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
              <h1 className="text-3xl font-poppins font-bold text-[#1E2A78] mb-2">Order Successfully Placed!</h1>
              <p className="text-gray-600">Thank you for shopping with Spare.in. We have sent a confirmation email to you.</p>
            </div>

            {/* Printable Receipt Container */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden print:shadow-none print:border-none print:m-0 print:p-0">
              {/* Receipt Header */}
              <div className="bg-[#1E2A78] text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center print:bg-white print:text-black print:border-b-2 print:border-black">
                <div>
                  <h2 className="text-3xl font-bold font-poppins tracking-wider mb-1"><span className="text-[#00C8FF] print:text-black">SPARE</span>.IN</h2>
                  <p className="text-sm opacity-80 print:opacity-100">India's Largest Spare Parts Marketplace</p>
                </div>
                <div className="mt-4 md:mt-0 text-left md:text-right">
                  <h3 className="text-xl font-semibold mb-1 uppercase tracking-widest text-[#00C8FF] print:text-gray-800">Tax Invoice</h3>
                  <p className="text-sm opacity-80 print:opacity-100">Order #{orderData.orderId}</p>
                </div>
              </div>

              {/* Receipt Body */}
              <div className="p-6 md:p-8">
                {/* Meta Info */}
                <div className="flex flex-col md:flex-row justify-between mb-8 pb-8 border-b border-gray-100 gap-6">
                  <div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Billed To</p>
                    <p className="font-semibold text-gray-800">{orderData.shippingAddress.name}</p>
                    <p className="text-gray-600 text-sm mt-1">{orderData.shippingAddress.address}</p>
                    <p className="text-gray-600 text-sm">{orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.pincode}</p>
                    <p className="text-gray-600 text-sm mt-1">Ph: {orderData.shippingAddress.phone}</p>
                  </div>
                  <div className="md:text-right">
                    <div className="mb-4">
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Date</p>
                      <p className="font-semibold text-gray-800 text-sm">{orderData.date}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Payment Method</p>
                      <p className="font-semibold text-gray-800 text-sm">{orderData.paymentMethod}</p>
                    </div>
                  </div>
                </div>

                {/* Items Table */}
                <div className="mb-8 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider print:bg-white print:border-b print:border-black">
                        <th className="p-3 font-semibold rounded-tl-lg">Item Description</th>
                        <th className="p-3 font-semibold text-center">Qty</th>
                        <th className="p-3 font-semibold text-right">Price</th>
                        <th className="p-3 font-semibold text-right rounded-tr-lg">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      {orderData.items.map((item, index) => (
                        <tr key={index} className="border-b border-gray-50">
                          <td className="p-3 text-gray-800 font-medium">{item.name}</td>
                          <td className="p-3 text-gray-600 text-center">{item.qty}</td>
                          <td className="p-3 text-gray-600 text-right">₹{item.price}</td>
                          <td className="p-3 text-gray-800 font-semibold text-right">₹{item.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Totals */}
                <div className="flex justify-end">
                  <div className="w-full md:w-1/2 space-y-3">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Subtotal</span>
                      <span>₹{orderData.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Discount (FLAT300)</span>
                      <span className="text-green-600">-₹{orderData.discount}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 pb-3 border-b border-gray-100">
                      <span>Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="font-bold text-gray-800 uppercase tracking-wider text-sm">Total Paid</span>
                      <span className="text-2xl font-bold text-[#1E2A78] print:text-black">₹{orderData.total}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Footer Note */}
              <div className="bg-gray-50 p-6 text-center text-xs text-gray-500 border-t border-gray-100 print:bg-white print:border-none print:mt-10">
                <p>This is a computer generated receipt and does not require a physical signature.</p>
                <p className="mt-1">For any queries, please contact support@spare.in or WhatsApp +91 98765 43210.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4 print:hidden">
              <button 
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 bg-white border-2 border-[#1E2A78] text-[#1E2A78] px-8 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors"
              >
                <FiPrinter className="text-lg" /> Print Receipt
              </button>
              <Link to="/products" className="flex items-center justify-center bg-[#00C8FF] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#1E2A78] transition-colors">
                Continue Shopping
              </Link>
            </div>
            
            <style>{`
              @media print {
                body * {
                  visibility: hidden;
                }
                .max-w-3xl, .max-w-3xl * {
                  visibility: visible;
                }
                .max-w-3xl {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  margin: 0;
                  padding: 0;
                }
                .print\\:hidden {
                  display: none !important;
                }
              }
            `}</style>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-poppins font-bold text-[#1E2A78] mb-8 border-b pb-4">Checkout</h1>
            
            <div className="flex gap-4 mb-8">
              <div className={`flex-1 border-b-4 pb-2 ${step >= 1 ? 'border-[#00C8FF] text-[#00C8FF]' : 'border-gray-200 text-gray-400'} font-medium`}>1. Shipping</div>
              <div className={`flex-1 border-b-4 pb-2 ${step >= 2 ? 'border-[#00C8FF] text-[#00C8FF]' : 'border-gray-200 text-gray-400'} font-medium`}>2. Payment</div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              {step === 1 && (
                <div>
                  <h2 className="text-xl font-poppins font-semibold mb-6">Shipping Address</h2>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input type="text" placeholder="First Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#00C8FF]" />
                      <input type="text" placeholder="Last Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#00C8FF]" />
                    </div>
                    <input type="text" placeholder="Address Line 1" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#00C8FF]" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input type="text" placeholder="City" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#00C8FF]" />
                      <input type="text" placeholder="State" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#00C8FF]" />
                      <input type="text" placeholder="Pincode" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#00C8FF]" />
                    </div>
                    <input type="text" placeholder="Phone Number" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#00C8FF]" />
                    
                    <div className="mt-8 flex justify-end">
                      <button 
                        type="button"
                        onClick={() => setStep(2)}
                        className="bg-[#1E2A78] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#00C8FF] transition-colors"
                      >
                        Continue to Payment
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="text-xl font-poppins font-semibold mb-6">Payment Method</h2>
                  <div className="space-y-4">
                    <label className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-[#00C8FF] transition-colors">
                      <input type="radio" name="payment" className="w-5 h-5 text-[#00C8FF]" defaultChecked />
                      <div>
                        <p className="font-semibold text-gray-800">Razorpay (Cards, UPI, NetBanking)</p>
                        <p className="text-sm text-gray-500">Secure payment via Razorpay gateway</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-[#00C8FF] transition-colors">
                      <input type="radio" name="payment" className="w-5 h-5 text-[#00C8FF]" />
                      <div>
                        <p className="font-semibold text-gray-800">Cash on Delivery (COD)</p>
                        <p className="text-sm text-gray-500">Pay when you receive the product</p>
                      </div>
                    </label>
                  </div>
                  
                  <div className="mt-8 flex justify-between">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-gray-500 font-medium hover:text-[#1E2A78]"
                    >
                      Back to Shipping
                    </button>
                    <button 
                      type="button"
                      onClick={() => setStep(3)}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-600 transition-colors shadow-lg shadow-green-500/30"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;
