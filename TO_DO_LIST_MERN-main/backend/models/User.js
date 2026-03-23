// backend/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },

  // email and phone both unique (we'll use email for Google-matching)
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  // phone is required only for non-Google accounts
  phone: {
    type: String,
    required: function () { return !this.googleId; },
    unique: true,
    sparse: true, // allows multiple nulls
    trim: true,
  },


  // password is required only for non-Google accounts
  password: {
    type: String,
    required: function () { return !this.googleId; },
    select: false
  },

  googleId: { type: String, default: null },

  // Reset password (email) — store hashed token + expiry
  resetPasswordToken: { type: String, default: null },
  resetPasswordExpires: { type: Date, default: null },

  // OTP for phone resets (we'll store hashed OTP + expiry)
  phoneOTP: { type: String, default: null },
  phoneOTPExpires: { type: Date, default: null },

}, { timestamps: true });


/**
 * Hash password before save when it's new/modified
 */
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  if (!this.password) return next(); // just in case (e.g., Google-only account)

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    return next();
  } catch (err) {
    return next(err);
  }
});


/**
 * Compare plain password with stored hash.
 * Note: password field is select:false by default — make sure to select('+password') when querying.
 */
userSchema.methods.comparePassword = async function (candidatePassword) {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};


/**
 * Generate a secure token for password reset (email).
 * - stores the hashed token in DB
 * - sets expiry (1 hour)
 * - returns the raw token (send this to user by email)
 */
userSchema.methods.generatePasswordReset = function () {
  const token = crypto.randomBytes(32).toString('hex');
  this.resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');
  this.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
  return token;
};


/**
 * Generate numeric OTP for phone reset
 * - stores hashed OTP in DB
 * - sets expiry (10 minutes)
 * - returns raw OTP (send via SMS)
 */
userSchema.methods.generateOTP = function () {
  const otp = (Math.floor(100000 + Math.random() * 900000)).toString(); // 6-digit
  this.phoneOTP = crypto.createHash('sha256').update(otp).digest('hex');
  this.phoneOTPExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  return otp;
};


/**
 * Verify OTP (raw) against stored hashed OTP and expiry
 */
userSchema.methods.verifyOTP = function (otp) {
  if (!this.phoneOTP || !this.phoneOTPExpires) return false;
  const hashed = crypto.createHash('sha256').update(otp).digest('hex');
  return (hashed === this.phoneOTP && Date.now() < this.phoneOTPExpires);
};


/**
 * toJSON helper — strip sensitive fields when converting to JSON
 */
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.phoneOTP;
  return obj;
};


module.exports = mongoose.model('User', userSchema);
