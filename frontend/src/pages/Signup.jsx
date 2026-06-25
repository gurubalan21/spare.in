import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaApple, FaUser } from 'react-icons/fa';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setUser } from '../redux/slices/authSlice';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return alert("Passwords don't match");
    }
    setLoading(true);
    // Add real API call here later
    setTimeout(() => {
      alert("Simulating Signup Success!");
      dispatch(setUser({ email: formData.email, name: formData.name, role: 'user' }));
      navigate('/');
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[var(--color-dark-bg)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden mt-10">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
         <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[var(--color-accent-orange)] opacity-10 rounded-full blur-[100px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8 luxury-card p-10 rounded-3xl relative z-10"
      >
        <div>
          <h2 className="mt-6 text-center text-4xl font-black text-white tracking-tighter">
            JOIN THE CLUB
          </h2>
          <p className="mt-2 text-center text-sm text-[var(--color-text-secondary)]">
            Create your <span className="font-bold text-[var(--color-accent-orange)]">Spare.in</span> account
          </p>
        </div>

        <form onSubmit={handleSignup} className="mt-8 space-y-4">
          <div>
            <input type="text" name="name" required
              value={formData.name} onChange={handleChange}
              className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all glow-orange-border" 
              placeholder="Full Name" 
            />
          </div>
          <div>
            <input type="email" name="email" required
              value={formData.email} onChange={handleChange}
              className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all glow-orange-border" 
              placeholder="Email address" 
            />
          </div>
          <div>
            <input type="password" name="password" required
              value={formData.password} onChange={handleChange}
              className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all glow-orange-border" 
              placeholder="Password" 
            />
          </div>
          <div>
            <input type="password" name="confirmPassword" required
              value={formData.confirmPassword} onChange={handleChange}
              className="appearance-none rounded-xl relative block w-full px-4 py-4 bg-[var(--color-dark-bg)] border border-white/10 placeholder-[var(--color-text-muted)] text-white focus:outline-none focus:border-[var(--color-accent-orange)] focus:ring-1 focus:ring-[var(--color-accent-orange)] transition-all glow-orange-border" 
              placeholder="Confirm Password" 
            />
          </div>

          <button type="submit" disabled={loading} className="w-full flex justify-center py-4 px-4 font-bold rounded-xl text-white bg-[var(--color-accent-orange)] hover:bg-[var(--color-accent-orange-hover)] focus:outline-none transition-all glow-orange mt-6 disabled:opacity-70 disabled:cursor-not-allowed">
            {loading ? 'Processing...' : 'CREATE ACCOUNT'}
          </button>
        </form>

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
            <button type="button" className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl bg-[var(--color-dark-bg)] text-sm font-bold text-white hover:border-[var(--color-accent-orange)] transition-all">
              <FaGoogle className="text-white text-xl mr-2" />
              <span>Google</span>
            </button>
            <button type="button" className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/10 rounded-xl bg-[var(--color-dark-bg)] text-sm font-bold text-white hover:border-[var(--color-accent-orange)] transition-all">
              <FaApple className="text-white text-xl mr-2" />
              <span>Apple</span>
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-[var(--color-text-secondary)]">
          Already a member?{' '}
          <Link to="/login" className="font-bold text-[var(--color-accent-orange)] hover:text-[var(--color-accent-orange-hover)] transition-colors">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
