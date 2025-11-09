import React, { useContext, useState } from 'react'
import { MdOutlineEmail } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { TbLockPassword } from "react-icons/tb";
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { set } from 'mongoose';
import { RiLockPasswordFill } from "react-icons/ri";




const ReserPassword = () => {

  const {backendURL} = useContext(AppContext);

  axios.defaults.withCredentials = true;// to send cookies with request


  const navigare = useNavigate();
  const [email, setEmail] = useState('');//state to store email input
  const [newPassword, setNewPassword] = useState('');//state to store new password input
  const [confirmPassword, setConfirmPassword] = useState('');//state to store confirm password input
  const [isEmailSent, setIsEmailSent] = useState('');//state to track if email is sent
  const [otp, setOtp] = useState(0);//state to store otp input
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);//state to track if otp is submitted


  const inputRefs = React.useRef([]);
    const handleInput = (e, index) => {
  
      // Move to next input box on input
      if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1].focus();
  
      }
    }
  
    const handalekeyDown = (e, index) => {
      // Move to previous input box on backspace
      if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  
    const handlePaste = (e) => {
      // Handle paste event to fill all input boxes
      const pasteData = e.clipboardData.getData('Text')
      const pastArry = pasteData.split('');
      pastArry.forEach((char, index) => {
        if (index < inputRefs.current.length) {
          inputRefs.current[index].value = char;
        }
      });
    }


    const onSubmitEmail = async (e) => {
      e.preventDefault();
      try {
        const {data} = await axios.post(`${backendURL}/api/auth/send-reset-otp`, {
          email
        });
        data.success ? toast.success("Reset OTP sent to your email") : toast.error(data.message);
        data.success && setIsEmailSent(true);
        console.log("Response from backend:", data);
      } catch (error) {
        toast.error(error.message);
        
      }
    }

    const onSubmitOtp = async (e) => {
      e.preventDefault();
      try {
        const ArryOtp = inputRefs.current.map(input => input.value)
        setOtp(ArryOtp.join(''));
        setIsOtpSubmitted(true);

        
      } catch (error) {
        toast.error(error.message);
        
      }
    }

    const onSubmitNewPassword = async (e) => {
      e.preventDefault();

      if(newPassword !== confirmPassword){
        return toast.error("Passwords do not match");
      }

      try {
        const {data} = await axios.post(`${backendURL}/api/auth/reset-password`, {
          email,
          otp,
          newPassword
        });
        data.success ? toast.success("Password reset successfully") : toast.error(data.message);
        data.success && setTimeout(() => navigare('/login'), 1000);// navigate to login page after 1 second
        
      } catch (error) {
        toast.error(error.message);
        
      }
    }
  

  return (
    <div className='w-full h-screen flex flex-col relative items-center justify-center bg-gray-100 min-h-screen px-6 sm:px-0 bg-gradient-to-r from-blue-200 to-purple-400'>

    {/* enter email id to reset password */}
    {!isEmailSent && (

    <form action=""
      onSubmit={onSubmitEmail}
    className='bg-slate-900 cursor-pointer p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'
    >
      <h2 className='text-3xl font-semibold text-white text-center mb-3'>Reset Password</h2>
      <p className='text-center text-indigo-300 mb-6'>
        Enter your registered email id to reset your password.
      </p>

      <div className='mb-4 flex items-center fap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
        <MdOutlineEmail className='text-white text-2xl mr-3' />

        <input type="email"
          placeholder='Enter your email'
          className=' bg-transparent outline-none w-full text-white' required
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </div>
      
      <button
        className='py-2.5 w-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium'
        type='submit'
      >
        Submit
      </button>

    </form>
    )}


    {/* otp input form */}
    {isEmailSent && !isOtpSubmitted && (

     <form action="" 
      onSubmit={onSubmitOtp}
        className='bg-slate-900 cursor-pointer p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm mt-6' 
     
     >
          <h2 className='text-3xl font-semibold text-white text-center mb-3'> Reset password OTP</h2>
          <p className='text-center text-gray-300 mb-4'>
              Enter the 6-digit code sent to your email id.
          </p>

          

            <div className='flex justify-between mb-8' onPaste={handlePaste}>
              {Array(6).fill(0).map((_, index) => (
                <input type="text" maxLength={'1'} key={index} required
                  className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md'
                  ref={e => inputRefs.current[index] = e}
                  onInput={(e) => handleInput(e, index)}
                  onKeyDown={(e) => handalekeyDown(e, index)}

                />
              ))}
            </div>
          




          <button
            className='py-2.5 w-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium'
            type="submit"
          >
            verify OTP


          </button>
        </form>
    )}


        {/* enter new password form */}
    {isEmailSent && isOtpSubmitted && (

        <form action=""
      onSubmit={onSubmitNewPassword}
        className='bg-slate-900 cursor-pointer p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm mt-6'
     
     >
          <h2 className='text-3xl font-semibold text-white text-center mb-3'> Set New Password</h2>
          <p className='text-center text-gray-300 mb-4'>
              Enter your new password below.
          </p>

          

            <div className='mb-4 flex items-center fap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>

              <TbLockPassword className='text-white text-2xl mr-3'/>
              
              <input type="password"
                placeholder='Enter new password'
                className=' bg-transparent outline-none w-full text-white' required
                 onChange={e => setNewPassword(e.target.value)}
                value={newPassword}
               
              />
            </div>    
            <div className='mb-4 flex items-center fap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
              <RiLockPasswordFill className='text-white text-2xl mr-3'/>
              
              <input type="password"
                placeholder='Confirm new password'
                className=' bg-transparent outline-none w-full text-white' required
                  onChange={e => setConfirmPassword(e.target.value)}
                value={confirmPassword}
               
               
              />
            </div>
          <button
            className='py-2.5 w-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium'
            type="submit"
          >
            Reset Password
          </button>
        </form>
    )}


    </div>
  )
}

export default ReserPassword
