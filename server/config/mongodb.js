import mongoose from "mongoose";

// Connect to MongoDB
connectDB().catch(err => console.log(err));

async function connectDB() {

  await mongoose.connect('mongodb://0.0.0.0/authDB');
    console.log("MongoDB connected successfully");

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

export default connectDB;
