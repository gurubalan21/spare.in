import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaApple, FaMobileAlt, FaEnvelope } from 'react-icons/fa';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/slices/authSlice';

const Login = () => {
  const [loginMethod, setLoginMethod] = useState('email'); 
  
  // Form States
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ----- Email OTP Logic -----
  const handleSendEmailOtp = async (e) => {
    e.preventDefault();
    if (!email) return alert('Please enter your email.');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/send-email-otp', { email });
      alert(`OTP Generated for Email: ${res.data.dev_otp}`);
      setIsOtpSent(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Error sending OTP');
    }
    setLoading(false);
  };

  const handleVerifyEmailOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-email-otp', { email, otp });
      dispatch(setUser(res.data)); 
      navigate('/'); 
    } catch (err) {
      alert(err.response?.data?.message || 'Invalid OTP');
    }
    setLoading(false);
  };

  // ----- Custom Mobile OTP Logic -----
  const handleSendMobileOtp = async (e) => {
    e.preventDefault();
    if (!mobile) return alert('Please enter mobile number.');
    
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/send-mobile-otp', { phone: mobile });
      alert(`OTP Generated for Mobile: ${res.data.dev_otp}`);
      setIsOtpSent(true);
    } catch (err) {
      console.error(err);
      alert('Error sending SMS OTP via Custom Backend.');
    }
    setLoading(false);
  };

  const handleVerifyMobileOtp = async (e) => {
    e.preventDefault();
    if (!otp) return alert('Please enter OTP.');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-mobile-otp', { phone: mobile, otp });
      dispatch(setUser(res.data));
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Invalid SMS OTP.');
    }
    setLoading(false);
  };

  // ----- Mock Google Login Logic -----
  const handleGoogleLogin = async () => {
     alert("Simulating Google Login...");
     dispatch(setUser({ email: 'user@gmail.com', name: 'Google User', role: 'user', avatar: 'https://ui-avatars.com/api/?name=Google+User' }));
     navigate('/');
  };

  // ----- Mock Apple Login Logic -----
  const handleAppleLogin = async () => {
     alert("Simulating Apple Login...");
     dispatch(setUser({ email: 'user@icloud.com', name: 'Apple User', role: 'user', avatar: 'https://ui-avatars.com/api/?name=Apple+User' }));
     navigate('/');
  };

  return (
    <div className="min-h-screen bg-[var(--color-dark-bg)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden mt-10">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[var(--color-accent-orange)] opacity-10 rounded-full blur-[100px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8 luxury-card p-10 rounded-3xl relative z-10"
      >
        <div>
          <h2 className="mt-6 text-center text-4xl font-black text-white tracking-tighter">
            WELCOME BACK
          </h2>
          <p className="mt-2 text-center text-sm text-[var(--color-text-secondary)]">
            Login to your <span className="font-bold text-[var(--color-accent-orange)]">Spare.in</span> account
          </p>
        </div>
        
        <div className="flex justify-center space-x-4 mb-6 bg-[var(--color-dark-bg)] p-1 rounded-full border border-white/5">
          <button 
            type="button"
            onClick={() => { setLoginMethod('email'); setIsOtpSent(false); setOtp(''); }}
            className={`flex-1 py-2 rounded-full text-sm font-bold transition-all ${loginMethod === 'email' ? 'bg-[var(--color-dark-card-hover)] text-white shadow-[0_0_10px_rgba(255,255,255,0.05)] border border-white/10' : 'text-[var(--color-text-muted)] hover:text-white'}`}
          >
            <FaEnvelope className="inline mr-2" /> Email
          </button>
          <button 
            type="button"
            onClick={() => { setLoginMethod('mobile'); setIsOtpSent(false); setOtp(''); }}
            className={`flex-1 py-2 rounded-full text-sm font-bold transition-all ${loginMethod === 'mobile' ? 'bg-[var(--color-dark-card-hover)] text-white shadow-[0_0_10px_rgba(255,255,255,0.05)] border border-white/10' : 'text-[var(--color-text-muted)] hover:text-white'}`}
          >
            <FaMobileAlt className="inline mr-2" /> Mobile
          </button>
        </div>

        <div className="mt-8 space-y-6">
          {loginMethod === 'email' ? (
            <form onSubmit={isOtpSent ? handleVerifyEmailOtp : handleSendEmailOtp} className="space-y-4">
              <div>
                <input type="email" required disabled={isOtpSent}
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all disabled:opacity-50 glow-orange-border" 
                  placeholder="Email address" 
                />
              </div>
              
              {isOtpSent && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <input type="text" required maxLength="6"
                    value={otp} onChange={(e) => setOtp(e.target.value)}
                    className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all mt-4 text-center tracking-widest font-bold text-lg glow-orange-border" 
                    placeholder="Enter 6-Digit OTP" 
                  />
                </motion.div>
              )}

              <button type="submit" disabled={loading} className="w-full flex justify-center py-4 px-4 font-bold rounded-xl text-white bg-[var(--color-accent-orange)] hover:bg-[var(--color-accent-orange-hover)] focus:outline-none transition-all glow-orange mt-4 disabled:opacity-70 disabled:cursor-not-allowed">
                {loading ? 'Processing...' : (isOtpSent ? 'VERIFY & LOGIN' : 'GENERATE OTP')}
              </button>
            </form>
          ) : (
            <form onSubmit={isOtpSent ? handleVerifyMobileOtp : handleSendMobileOtp} className="space-y-4">
              <div>
                <input type="tel" required disabled={isOtpSent}
                  value={mobile} onChange={(e) => setMobile(e.target.value)}
                  className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all disabled:opacity-50 glow-orange-border" 
                  placeholder="Mobile Number (e.g. 9876543210)" 
                />
              </div>
              
              {isOtpSent && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <input type="text" required maxLength="6"
                    value={otp} onChange={(e) => setOtp(e.target.value)}
                    className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all mt-4 text-center tracking-widest font-bold text-lg glow-orange-border" 
                    placeholder="Enter SMS OTP" 
                  />
                </motion.div>
              )}

              <button type="submit" disabled={loading} className="w-full flex justify-center py-4 px-4 font-bold rounded-xl text-white bg-[var(--color-accent-orange)] hover:bg-[var(--color-accent-orange-hover)] focus:outline-none transition-all glow-orange mt-4 disabled:opacity-70 disabled:cursor-not-allowed">
                {loading ? 'Processing...' : (isOtpSent ? 'VERIFY & LOGIN' : 'GENERATE OTP')}
              </button>
            </form>
          )}
        </div>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[var(--color-dark-card)] text-[var(--color-text-muted)]">Or continue with</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button type="button" onClick={handleGoogleLogin} className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl bg-[var(--color-dark-bg)] text-sm font-bold text-white hover:border-[var(--color-accent-orange)] transition-all">
              <FaGoogle className="text-white text-xl mr-2" />
              <span>Google</span>
            </button>
            <button type="button" onClick={handleAppleLogin} className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl bg-[var(--color-dark-bg)] text-sm font-bold text-white hover:border-[var(--color-accent-orange)] transition-all">
              <FaApple className="text-white text-xl mr-2" />
              <span>Apple</span>
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-[var(--color-text-secondary)]">
          Not a member?{' '}
          <Link to="/signup" className="font-bold text-[var(--color-accent-orange)] hover:text-[var(--color-accent-orange-hover)] transition-colors">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
