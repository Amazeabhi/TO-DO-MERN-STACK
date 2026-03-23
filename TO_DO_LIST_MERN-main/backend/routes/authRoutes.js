// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  googleAuth
} = require('../controllers/authController');

// routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

// Forgot password (email or phone)
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);   // email reset

// router.post('/send-otp', sendOTP);                       // phone reset request
// router.post('/verify-otp', verifyOTPAndReset);           // phone reset verify

// Google OAuth (placeholder for now)
router.post('/google', googleAuth);

module.exports = router;
