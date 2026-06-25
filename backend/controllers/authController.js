import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// In-memory store for OTPs (For production, use Redis or DB)
const otpStore = new Map();

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

// @desc    Send Email OTP
// @route   POST /api/auth/send-email-otp
// @access  Public
export const sendEmailOtp = async (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  // Generate a 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Store OTP with 5 minute expiry
  otpStore.set(email, {
    otp,
    expires: Date.now() + 5 * 60 * 1000 // 5 mins
  });

  // In a real app, you would use Nodemailer here to send the email.
  // For development, we log it to the console.
  console.log(`[MOCK EMAIL] To: ${email} | Subject: Your Spare.in Login OTP | Body: Your OTP is ${otp}`);

  res.status(200).json({ 
    message: 'OTP sent successfully to email.',
    // Sending back OTP in dev mode for easy testing (REMOVE IN PROD)
    dev_otp: otp 
  });
};

// @desc    Verify Email OTP and Login/Signup
// @route   POST /api/auth/verify-email-otp
// @access  Public
export const verifyEmailOtp = async (req, res) => {
  const { email, otp } = req.body;

  const storedData = otpStore.get(email);

  if (!storedData) {
    return res.status(400).json({ message: 'OTP expired or not requested' });
  }

  if (Date.now() > storedData.expires) {
    otpStore.delete(email);
    return res.status(400).json({ message: 'OTP has expired' });
  }

  if (storedData.otp !== otp) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }

  // OTP is valid. Find or create user.
  let user = await User.findOne({ email });

  if (!user) {
    user = await User.create({ email });
  }

  // Clear OTP
  otpStore.delete(email);

  res.status(200).json({
    _id: user._id,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
  });
};

// @desc    Send Mobile OTP
// @route   POST /api/auth/send-mobile-otp
// @access  Public
export const sendMobileOtp = async (req, res) => {
  const { phone } = req.body;
  
  if (!phone) {
    return res.status(400).json({ message: 'Phone is required' });
  }

  // Generate a 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Store OTP with 5 minute expiry
  otpStore.set(phone, {
    otp,
    expires: Date.now() + 5 * 60 * 1000 // 5 mins
  });

  console.log(`[MOCK SMS] To: ${phone} | Body: Your Spare.in OTP is ${otp}`);

  res.status(200).json({ 
    message: 'OTP sent successfully to mobile.',
    dev_otp: otp 
  });
};

// @desc    Verify Mobile OTP and Login/Signup
// @route   POST /api/auth/verify-mobile-otp
// @access  Public
export const verifyMobileOtp = async (req, res) => {
  const { phone, otp } = req.body;

  const storedData = otpStore.get(phone);

  if (!storedData) {
    return res.status(400).json({ message: 'OTP expired or not requested' });
  }

  if (Date.now() > storedData.expires) {
    otpStore.delete(phone);
    return res.status(400).json({ message: 'OTP has expired' });
  }

  if (storedData.otp !== otp) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }

  // OTP is valid. Find or create user.
  let user = await User.findOne({ phone });

  if (!user) {
    user = await User.create({ phone });
  }

  // Clear OTP
  otpStore.delete(phone);

  res.status(200).json({
    _id: user._id,
    phone: user.phone,
    role: user.role,
    token: generateToken(user._id),
  });
};

// @desc    Login/Signup with Firebase Token (Google, Apple, Phone)
// @route   POST /api/auth/firebase-login
// @access  Public
export const firebaseLogin = async (req, res) => {
  const { uid, email, phone, name, picture } = req.body;
  // Note: In production, verify the Firebase ID Token securely using firebase-admin
  // const decodedToken = await admin.auth().verifyIdToken(req.body.idToken);

  if (!uid) {
    return res.status(400).json({ message: 'Firebase UID is required' });
  }

  try {
    // Determine the primary identifier
    let query = {};
    if (email) query.email = email;
    else if (phone) query.phone = phone;
    else return res.status(400).json({ message: 'Email or Phone is required from Firebase' });

    let user = await User.findOne(query);

    if (!user) {
      // Create new user
      user = await User.create({
        email: email || undefined,
        phone: phone || undefined,
        name: name || undefined,
        avatar: picture || undefined,
      });
    }

    res.status(200).json({
      _id: user._id,
      email: user.email,
      phone: user.phone,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
