import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';


import connectDB from './config/mongodb.js';
import authRoutes from './routes/authRoutes.js';
import userRoute from './routes/userRoute.js';

// Initialize Express app
const app = express();
const PORT = 5000;

// Connect to MongoDB
connectDB();

const allowedOrigins = ['http://localhost:5173'];

// Middleware
app.use(express.json());// to parse JSON request bodies
app.use(cookieParser());
app.use(cors({ origin:allowedOrigins, credentials: true }));


// API endpoints
app.get('/',(req, res)=>{
    res.send('Hello World!');
})
app.use('/api/auth', authRoutes);//auth routes
app.use('/api/user', userRoute);//user routes


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
