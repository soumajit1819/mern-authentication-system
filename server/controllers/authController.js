import bcrypt from "bcryptjs"; // Import bcrypt for password hashing
import jwt from "jsonwebtoken"; // Import jsonwebtoken for token generation
import nodemailer from "nodemailer";// Import nodemailer for email sending
import userModel from "../models/userModel.js";
import transporter from "../config/nodemailer.js";// Import nodemailer for sending emails
import dotenv from "dotenv";// Import dotenv to manage environment variables
import e from "express";
import { EMAIL_VERIFICATION_TEMPLATE, PASSWORD_RESET_TEMPLATE } from "../config/emailTemplates.js";

dotenv.config();// Load environment variables from .env file

// User Registration Controller

export const register = async (req, res) => {
  // Extract data from request body
  const { name, email, password } = req.body;

  // Simple validation
  if (!name || !email || !password) {
    return res.json({ success: false, message: "Fields are required" });
  }

  // Check if user already exists
  try {
    const existingUser = await userModel.findOne({ email }); // if user with email exists return that user document neither null

    // Check if user already exists
    if (existingUser) {
      return res.json({
        success: false,
        message: "You are already created an account",
      });

    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user
    const user = new userModel({ name, email, password: hashedPassword });

    

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set token in HTTP-only cookie and send response
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict", //nan when cross-site request and local host only strict
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days * 24 hours * 60 minutes * 60 seconds * 1000 milliseconds
    });



    // Async function to send email

  const mailOptions = {
    from: process.env.SENDER_EMAIL, // sender address from .env
    to: email, // list of receivers
    subject: "Welcome to Our Platform!", // Subject line
    text: `Hello ${name},\n\nThank you for registering on our platform. We're excited to have you on board!\n\nBest regards,\nThe Team`, // plain text body
   
  }
  // Send email
    await transporter.sendMail(mailOptions);  


    // Save user to database
    await user.save();

    // Send success response

    res.json({
      success: true,
      message: "User registered successfully",
      user: { name, email },
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// user login controller
export const login = async (req, res) => {
  const { email, password } = req.body;

  // Simple validation
  if (!email || !password) {
    return res.json({ success: false, message: "Fields are required" });
  }

  // Check if user exists
  try {
    const user = await userModel.findOne({ email }); // if user with email exists return that user document neither null
    // Validate user existence
    if (!user) {
      return res.json({ success: false, message: "Invalid email" });
    }

    // Validate password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    // Check if password is valid
    if (!isPasswordValid) {
      return res.json({ success: false, message: "Invalid password" });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });


    // Set token in HTTP-only cookie and send response
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict", //nan when cross-site request and local host only strict
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days * 24 hours * 60 minutes * 60 seconds * 1000 milliseconds
    });

    // Send success response
    res.json({
      success: true,
      message: "User logged in successfully",
      user: { name: user.name, email: user.email },
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// User Logout Controller
export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    return res.json({ success: true, message: "User logged out successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Send Verify OTP Controller
export const sendVerifyOtp= async(req,res)=>{

  try {
    const {userId}= req.body;

    const user= await userModel.findById(userId);
    
    // Check if user exists
    if(user.isVerified){
      return res.json({success:false, message:"User is already verified" });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.verifyotp= otp;
    user.verifiedotpExpireAt= Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes

    await user.save();

    //date.now() gives current time in milliseconds
    const expireTime= new Date(user.verifiedotpExpireAt).toLocaleTimeString();
    const sendTime= new Date().toLocaleTimeString();

    // Send OTP via email
    const mailOptions = {
      from: process.env.SENDER_EMAIL, // sender address from .env
      to: user.email, // list of receivers
      subject: "Your Verification OTP", // Subject line
  //     html: ` <p>Hello ${user.name},</p>
  //   <p>Your OTP for verification is: <b>${otp}</b></p>
  //   <p>Sent at: <b>${sendTime}</b></p>
  //   <p>This OTP is valid for 10 minutes (until <b>${expireTime}</b>).</p>
  //   <p>Best regards,<br>The Team</p>
  // `, // html body
      html: EMAIL_VERIFICATION_TEMPLATE.replace("{{email}}", user.email).replace("{{otp}}", otp, 
      ).replace("{{sendTime}}", sendTime).replace("{{expireTime}}", expireTime
      ), // html body
    };
    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Verification OTP sent to your email" });


    
  } catch (error) {
    res.json({ success: false, message: error.message });
    
  }
}


// Verify Email Controller
export const verifyEmail= async(req,res)=>{

  const {userId, otp}= req.body;

  if(!userId || !otp){
    return res.json({success:false, message:"Fields are required" });
  }

  try {
    const user= await userModel.findById(userId);
    if(!user){
      return res.json({success:false, message:"User not found" });

    }

    if(user.verifyotp === '' || user.verifyotp !== otp){
      return res.json({success:false, message:"Invalid OTP" });
      
    }

    if(user.verifiedotpExpireAt < Date.now()){
      return res.json({success:false, message:"OTP has Expired" });
      
    }
    user.isVerified= true;
    user.verifyotp= '';
    user.verifiedotpExpireAt= 0;

    await user.save();

    res.json({ success: true, message: "Email verified successfully" });
    

    
  } catch (error) {
    res.json({ success: false, message: error.message });
    
  }
}

// Is Authenticated Controller
export const isAuthenticated= async(req,res)=>{

  try {
    
    return res.json({ success: true, message: "User is authenticated" });


  } catch (error) {
    res.json({ success: false, message: error.message });
    
  }
}

export const sendResetOtp = async(req,res)=>{

    const {email}= req.body;
    
    if(!email){
      return res.json({success:false, message:"Email is required" });
    }
    
    try {

      const user= await userModel.findOne({email});

      if(!user){
        return res.json({success:false, message:"User not found" });
      }
      
      // Generate OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      user.resetOtp= otp;
      user.resetOtpExpireAt= Date.now() + 10 * 60 * 1000; // OTP valid for 10 minutes

      await user.save();
      // date time
      const expireTime= new Date(user.resetOtpExpireAt).toLocaleTimeString();
      const sendTime= new Date().toLocaleTimeString();
      // Send OTP via email
      const mailOptions={
        from: process.env.SENDER_EMAIL, // sender address from .env
        to: user.email, // list of receivers
        subject: "Your Password Reset OTP", // Subject line
        // html: `<p>Hello ${user.name},</p><p>Your OTP for password reset is: <b>${otp}</b></p>
        // <p>Sent at: <b>${sendTime}</b></p>
        // <p>This OTP is valid for 10 minutes (untile ${expireTime}).</p><p>Best regards,<br>The Team</p>`, // html body
        html: PASSWORD_RESET_TEMPLATE.replace("{{email}}", user.email).replace("{{otp}}", otp, ).replace("{{sendTime}}", sendTime).replace("{{expireTime}}", expireTime
        ), // html body
      };
      await transporter.sendMail(mailOptions);

      res.json({ success: true, message: "OTP sended to your email" });    

      } catch (error) {
      res.json({ success: false, message: error.message });
      
    }

}

// Reset Password Controller
export const resetPassword= async(req,res)=>{
  const {email, otp, newPassword}= req.body;

  if(!email || !otp || !newPassword){
    return res.json({success:false, message:"Fields are required" });
  }
  
  try {
    const user= await userModel.findOne({email});

    if(!user){
      return res.json({success:false, message:"User not found" });
    }
    
    if(user.resetOtp === '' || user.resetOtp !== otp){
      return res.json({success:false, message:"Invalid OTP" });
    }
    
    if(user.resetOtpExpireAt < Date.now()){
      return res.json({success:false, message:"OTP has Expired" });
    }
    const hashedPassword= await bcrypt.hash(newPassword, 10);
    user.password= hashedPassword;
    user.resetOtp= '';
    user.resetOtpExpireAt= 0;

    await user.save();

    res.json({ success: true, message: "Password reset successfully" });
    
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
}