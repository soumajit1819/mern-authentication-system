import userModel from "../models/userModel.js";


// Get User Data Controller for profile display
export const getUserData= async(req,res)=>{
    try {

        const {userId} = req.body;// Get userId from request body
        
        const user= await userModel.findById(userId);// Fetch user data from database

        if(!user){
            return res.json({success:false, message:"User not found" });
        }

        console.log("✅ User data fetched successfully:", user.name, user.email);


        res.json({
            success:true,
            userdata:{
                name: user.name,
                email: user.email,
                isVerified: user.isVerified
            }
        })
        
    } catch (error) {
        res.json({ success: false, message: error.message });
        
    }
}