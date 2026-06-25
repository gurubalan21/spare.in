import express from 'express';
import { 
    sendEmailOtp, 
    verifyEmailOtp, 
    sendMobileOtp,
    verifyMobileOtp,
    firebaseLogin 
} from '../controllers/authController.js';

const router = express.Router();

// Custom Email OTP routes
router.post('/send-email-otp', sendEmailOtp);
router.post('/verify-email-otp', verifyEmailOtp);

// Custom Mobile OTP routes
router.post('/send-mobile-otp', sendMobileOtp);
router.post('/verify-mobile-otp', verifyMobileOtp);

// Firebase verification (for Google, Apple)
router.post('/firebase-login', firebaseLogin);

export default router;
