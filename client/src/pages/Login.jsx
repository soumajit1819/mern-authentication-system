import React, { useContext } from 'react'

import { GoPerson } from "react-icons/go";
import { MdNoMealsOuline, MdOutlineEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import {useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {

  const navigate = useNavigate();

  const {backendURL, setIsLoggedIn, getUserData} = useContext(AppContext);

  const [state, setState] = React.useState('Sign Up');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();// prevent form from reloading page

      axios.defaults.withCredentials = true;// to send cookies with request


      if (state === 'Sign Up') {
        // Sign Up logic
        const {data}= await axios.post(`${backendURL}/api/auth/register`, {
          name,
          email,
          password
        });
        console.log("Register Response:", data);

        if(data.success){
          setIsLoggedIn(true);
          getUserData();
          setTimeout(() => navigate('/email-verify'), 1000); // 1 second delay
          toast.success("Registered Successfully");
           

        }else{
          toast.error(data.message);
        }

      }else {
        // Login logic
        const {data} = await axios.post(`${backendURL}/api/auth/login`, {
          email,
          password
        });
        console.log("Login Response:", data);

        if(data.success){
          setIsLoggedIn(true);
          getUserData();
           toast.success("Logged in Successfully");
            setTimeout(() => navigate('/'), 1000); // 1 second delay
        }else{
          toast.error(data.message);
        }


      }
      
    } catch (error) {
      toast.error(error.message);

      
    }
  }

  return (
    <div className='w-full h-screen flex flex-col relative items-center justify-center bg-gray-100 min-h-screen px-6 sm:px-0 bg-gradient-to-r from-blue-200 to-purple-400'>

      <div className='bg-slate-900 cursor-pointer p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'>
        <h2 className=' text-3xl font-semibold text-white text-center mb-3'>{state === 'Sign Up' ? 'Create account' : 'Login'}</h2>
        <p className=' text-center text-sm mb-6'>{state === 'Sign Up' ? 'Create your account' : 'Login to your account!'}</p>

        <form onSubmit={onSubmitHandler}>

          {/* input name fild when sinup*/}
          {state === 'Sign Up' && (
            <div className='mb-4 flex items-center fap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
              <GoPerson className='text-white text-2xl mr-3' />

              <input type="text"
                placeholder='Enter your name'
                className=' bg-transparent outline-none' required
                onChange={e => setName(e.target.value)}
                value={name}
              />
            </div>
          )}


          {/* email field */}
          <div className='mb-4 flex items-center fap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <MdOutlineEmail className='text-white text-2xl mr-3' />

            <input
              type="email"
              placeholder='Enter email'
              className=' bg-transparent outline-none'
              required
              onChange={e => setEmail(e.target.value)}
              value={email}
            />
          </div>
          {/* password field */}
          <div className='mb-4 flex items-center fap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <RiLockPasswordLine className='text-white text-2xl mr-3' />

            <input 
            type="password" 
            placeholder='Enter password' 
            className=' bg-transparent outline-none' 
            required 
            onChange={e => setPassword(e.target.value)} 
            value={password}
            />
          </div>

          {/* chinging forgot password to p tag */}

          <p className='mb-4 text-indigo-500 cursor-pointer'
          onClick={() =>navigate('/reset-password')}>Forgot password?</p>

          <button  type='submit' className='py-2.5 w-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium'>{state}</button>

          {state === 'Sign Up' ? (
            <p className=' text-gray-400 text-center text-xs mt-4'>Already have an account?
              <span className=' text-blue-400 cursor-pointer underline' onClick={() => setState('Login')}> Login here</span>
            </p>
          ) : (
            <p className=' text-gray-400 text-center text-xs mt-4'>Don't have an account?
              <span className=' text-blue-400 cursor-pointer underline' onClick={() => setState('Sign Up')}> Sign Up</span>
            </p>
          )}



        </form>
      </div>
    </div>
  )
}

export default Login
