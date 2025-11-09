import express from 'express';
import userAuth from '../middleware/userAuth.js';
import { getUserData } from '../controllers/userController.js';

const userRoute = express.Router();// creating router instance

userRoute.get('/data', userAuth, getUserData);// defining route for fetching user data

export default userRoute;// exporting the router instance