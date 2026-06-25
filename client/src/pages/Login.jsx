import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50/80 p-4">
      <Helmet>
        <title>Login - Spare.in</title>
      </Helmet>
      
      <div className="bg-white rounded-[20px] shadow-2xl flex max-w-[800px] w-full overflow-hidden h-[450px]">
        
        {/* Left Side - Deep Purple */}
        <div className="w-full md:w-3/5 bg-[#3B0060] p-10 flex flex-col justify-center text-white relative">
          
          <h1 className="text-4xl font-extrabold tracking-tighter mb-4 text-white">spare.in</h1>
          
          <h2 className="text-2xl font-bold mb-10 leading-snug">
            Lowest Prices Everyday<br/>in minutes
          </h2>
          
          <form className="w-full max-w-sm mb-4">
            <div className="flex bg-white rounded-xl overflow-hidden h-12 mb-4">
              <div className="flex items-center px-4 border-r border-gray-200 text-gray-800 font-semibold bg-white text-[15px]">
                IN +91 <span className="ml-2 text-gray-400 text-xs">▼</span>
              </div>
              <input 
                type="tel" 
                placeholder="Enter Phone Number" 
                className="flex-grow px-4 outline-none text-gray-800 placeholder-gray-400 font-medium bg-white"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>
            
            <button 
              type="button" 
              className="w-full bg-[#FF2E63] hover:bg-[#E62858] text-white font-bold h-12 rounded-xl transition-colors shadow-sm"
            >
              Continue
            </button>
          </form>
          
          <p className="text-[11px] text-center text-white/80 max-w-sm font-medium mt-2">
            By continuing, you agree to our<br/>
            <Link to="#" className="text-[#FF2E63] hover:underline">Terms of Service</Link> & <Link to="#" className="text-[#FF2E63] hover:underline">Privacy Policy</Link>
          </p>
        </div>

        {/* Right Side - White */}
        <div className="hidden md:flex w-2/5 flex-col items-center justify-center p-8 bg-white relative">
          
          <div className="absolute top-4 right-4">
            <button className="text-gray-900 hover:bg-gray-100 rounded-full p-2 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
               </svg>
            </button>
          </div>

          <div className="w-32 h-32 bg-[#F6EDFF] rounded-full flex items-center justify-center mb-6">
             <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&q=80" alt="Phone App" className="w-16 h-16 object-cover rounded-xl shadow-lg mix-blend-multiply" />
          </div>
          
          <h3 className="text-[#3B0060] font-extrabold text-xl text-center leading-tight mb-2">
            Order faster &<br/>easier everytime
          </h3>
          <p className="text-gray-500 text-sm font-medium mb-8">
            with the Spare.in App
          </p>
          
          <div className="flex flex-col gap-3 w-full max-w-[180px]">
             <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="cursor-pointer hover:opacity-90 transition-opacity" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Download on the App Store" className="cursor-pointer hover:opacity-90 transition-opacity" />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Login;
