import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiTrash2, FiArrowRight } from 'react-icons/fi';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Premium Ventilated Brake Disc Caliper',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1620882813824-34351336c7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      quantity: 1,
      brand: 'Brembo Compatible'
    },
    {
      id: 2,
      name: 'High-Performance Spark Plug',
      price: 450,
      image: 'https://cdn-icons-png.flaticon.com/512/3255/3255642.png',
      quantity: 4,
      brand: 'NGK'
    }
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;

  return (
    <div className="bg-gray-50 py-12 min-h-[60vh]">
      <Helmet>
        <title>Shopping Cart - Spare.in</title>
      </Helmet>

      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-poppins font-bold text-[#1E2A78] mb-8 border-b pb-4">Your Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <h2 className="text-2xl text-gray-500 font-medium mb-4">Your cart is empty</h2>
            <Link to="/" className="inline-block bg-[#00C8FF] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#1E2A78] transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center gap-6 relative">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center p-2">
                    <img src={item.image} alt={item.name} className="max-h-full mix-blend-multiply" />
                  </div>
                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="font-poppins font-semibold text-gray-800 text-lg line-clamp-1">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">Brand: {item.brand}</p>
                    <div className="text-[#1E2A78] font-bold text-xl">₹{item.price}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button className="px-3 py-1 hover:text-[#00C8FF]" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span className="px-3 py-1 font-medium border-x border-gray-300">{item.quantity}</span>
                      <button className="px-3 py-1 hover:text-[#00C8FF]" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-2"
                      title="Remove Item"
                    >
                      <FiTrash2 className="text-xl" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-fit">
              <h3 className="text-xl font-poppins font-bold text-gray-800 mb-6 pb-4 border-b">Order Summary</h3>
              <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (18% GST)</span>
                  <span className="font-medium">₹{tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="border-t pt-4 mb-8">
                <div className="flex justify-between items-center text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-[#1E2A78] text-2xl">₹{total.toFixed(2)}</span>
                </div>
              </div>
              <Link 
                to="/checkout" 
                className="w-full bg-[#1E2A78] text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#00C8FF] hover:shadow-[0_0_15px_rgba(0,200,255,0.4)] transition-all"
              >
                Proceed to Checkout <FiArrowRight />
              </Link>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
