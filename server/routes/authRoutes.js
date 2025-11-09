import express from 'express';
import { register , login ,logout, sendVerifyOtp, verifyEmail, isAuthenticated, sendResetOtp, resetPassword } from '../controllers/authController.js';
import userAuth from '../middleware/userAuth.js';

const authRoutes = express.Router();// creating router instance

authRoutes.post('/register',register);// defining route for user registration
authRoutes.post('/login',login);// defining route for user login
authRoutes.post('/logout',logout);// defining route for user logout
authRoutes.post('/send-verify-otp',userAuth,sendVerifyOtp);// defining route for sending verification OTP
authRoutes.post('/verify-account',userAuth,verifyEmail);// defining route for verifying user account
authRoutes.get('/is-auth',userAuth, isAuthenticated)
authRoutes.post('/send-reset-otp', sendResetOtp)
authRoutes.post('/reset-password', resetPassword)



export default authRoutes;// exporting the router instance
