import mongoose from "mongoose"; // Import mongoose


// Define User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true},
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  verifyotp: { type: String, default: ''},
  verifiedotpExpireAt: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },// New field to track verification status
  resetOtp: { type: String, default: ''},
  resetOtpExpireAt: { type: Number, default: 0 },

  
});

// Create User Model
const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel; // Export the model