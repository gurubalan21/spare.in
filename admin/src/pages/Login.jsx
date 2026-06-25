import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login
    navigate('/dashboard');
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      
      // SIMULATING GOOGLE POPUP DELAY
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockGoogleUser = {
        uid: 'google-admin-' + Math.floor(Math.random() * 1000000),
        email: 'admin@spare.in',
        name: 'Super Admin',
        picture: 'https://i.pravatar.cc/150?img=11'
      };

      const response = await fetch('http://localhost:5000/api/auth/firebase-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mockGoogleUser)
      });

      const data = await response.json();
      
      if (response.ok) {
        // Save JWT Token
        localStorage.setItem('sparein_admin_token', data.token);
        localStorage.setItem('sparein_admin_user', JSON.stringify(data));
        navigate('/dashboard'); // Redirect to Dashboard
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Google login error:', error);
      alert('Network error during Google login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f1f3f6] flex items-center justify-center p-4 font-poppins">
      {/* Flipkart-style Login Container */}
      <div className="w-full max-w-[850px] bg-white rounded flex overflow-hidden shadow-[0_2px_4px_0_rgba(0,0,0,.08)]" style={{ minHeight: '528px' }}>
        
        {/* Left Side - Blue Brand Panel */}
        <div className="w-[40%] bg-[#1E2A78] p-[40px] flex flex-col justify-between relative">
          <div>
            <h1 className="text-white text-[28px] font-medium mb-4 tracking-wide">Login</h1>
            <p className="text-gray-200 text-[18px] leading-[1.5] pr-4">
              Get access to your Orders, Customers, and Recommendations
            </p>
          </div>
          
          {/* Abstract graphic at bottom simulating Flipkart's illustration */}
          <div className="absolute bottom-0 left-0 w-full flex justify-center pb-8">
            <svg width="150" height="150" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 0C44.7715 0 0 44.7715 0 100C0 155.228 44.7715 200 100 200C155.228 200 200 155.228 200 100" fill="white" fillOpacity="0.05"/>
              <path d="M150 50L50 150M50 50L150 150" stroke="white" strokeOpacity="0.1" strokeWidth="20" strokeLinecap="round"/>
              <circle cx="100" cy="100" r="30" fill="white" fillOpacity="0.1"/>
            </svg>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-[60%] px-[35px] pt-[56px] pb-[16px] flex flex-col">
          <form onSubmit={handleLogin} className="flex-grow flex flex-col">
            
            {/* Floating Label Input for Email/Phone */}
            <div className="relative mb-6">
              <input 
                type="text" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full border-b border-gray-300 px-0 py-2 text-gray-800 bg-transparent outline-none focus:border-[#1E2A78] transition-colors placeholder-transparent"
                placeholder="Enter Email/Mobile number"
                required
              />
              <label 
                htmlFor="email"
                className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#1E2A78] cursor-text"
              >
                Enter Email/Mobile number
              </label>
            </div>

            {/* Floating Label Input for Password */}
            <div className="relative mb-8">
              <input 
                type="password" 
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full border-b border-gray-300 px-0 py-2 text-gray-800 bg-transparent outline-none focus:border-[#1E2A78] transition-colors placeholder-transparent"
                placeholder="Enter Password"
                required
              />
              <label 
                htmlFor="password"
                className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#1E2A78] cursor-text"
              >
                Enter Password
              </label>
              <button type="button" className="absolute right-0 top-2 text-sm text-[#1E2A78] font-medium hover:underline">
                Forgot?
              </button>
            </div>

            <p className="text-[12px] text-gray-500 mb-4">
              By continuing, you agree to Spare.in's <span className="text-[#1E2A78] cursor-pointer hover:underline">Terms of Use</span> and <span className="text-[#1E2A78] cursor-pointer hover:underline">Privacy Policy</span>.
            </p>

            <button 
              type="submit" 
              className="w-full bg-[#fb641b] hover:bg-[#f3590c] text-white font-medium text-[15px] py-3.5 rounded shadow-sm transition-colors mb-4"
            >
              Login
            </button>

            <div className="flex items-center my-2">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="mx-4 text-gray-400 text-xs font-medium">OR</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <button 
              type="button" 
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className={`w-full flex items-center justify-center gap-3 border border-gray-300 text-gray-700 font-medium text-[15px] py-3 rounded shadow-sm transition-colors mt-2 mb-4 ${isLoading ? 'bg-gray-100 cursor-not-allowed opacity-70' : 'bg-white hover:bg-gray-50'}`}
            >
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className={`w-5 h-5 ${isLoading ? 'animate-pulse' : ''}`} />
              {isLoading ? 'Authenticating...' : 'Continue with Google'}
            </button>

            <div className="text-center mt-auto mb-6">
              <span className="text-[#1E2A78] text-[14px] font-medium cursor-pointer hover:underline">
                New user? Link Google Account
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
