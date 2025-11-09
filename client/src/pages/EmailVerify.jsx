import axios from 'axios';
import React, { useContext, useEffect } from 'react';
import { toast } from 'react-toastify';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const EmailVerify = () => {

  const { backendURL, isLoggedIn, userData } = useContext(AppContext);
  const navigate = useNavigate();
  const [state, setState] = React.useState('Send OTP');


  const sendVerificationOTP = async () => {
    // Logic to send verification OTP
    try {
      axios.defaults.withCredentials = true;// to send cookies with request
      const { data } = await axios.post(`${backendURL}/api/auth/send-verify-otp`, {
        userId: userData._id,// assuming userData contains the logged-in user's data
      });
      if (data.success) {
        toast.success("Verification OTP sent to your email");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);

    }
  }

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


  const onsubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const otpArray = inputRefs.current.map(input => input.value);// Get values from all input boxes
      const otp = otpArray.join('');// Combine values to form the OTP string

      axios.defaults.withCredentials = true;// to send cookies with request
      const { data } = await axios.post(`${backendURL}/api/auth/verify-account`, {
        userId: userData._id,// assuming userData contains the logged-in user's data
        otp
      });
      if (data.success) {
        toast.success("Email verified successfully");
        //getUserData();
        navigate('/');
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.message);

    }
  }


  // Redirect if already verified
  useEffect(() => {
    if (isLoggedIn && userData && userData.isVerified) {
      navigate('/'); // redirect to home if already verified
    }
  }, [isLoggedIn, userData, navigate]);



  const header = state === 'Send OTP' ? 'Email Verification' : 'Verify OTP';

  return (
    <div className='w-full h-screen flex flex-col relative items-center justify-center bg-gray-100 min-h-screen px-6 sm:px-0 bg-gradient-to-r from-blue-200 to-purple-400'>

      <div className='bg-slate-900 cursor-pointer p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'>
        <form action="" className='' onSubmit={onsubmitHandler}>
          <h2 className='text-3xl font-semibold text-white text-center mb-3'>{header}</h2>
          <p className='text-center text-gray-300 mb-4'>
            {
              state === 'Send OTP' ? 'Click below to send OTP to your email.' : 'Enter the 6-digit code sent to your email id.'
            }
          </p>

          {state === 'Verify OTP' && (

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
          )}




          <button onClick={(e) => {
            if (state === 'Send OTP') {
              e.preventDefault();
              sendVerificationOTP();
              setState('Verify OTP');
            } else {
              onsubmitHandler(e);
            }

          }}
            className='py-2.5 w-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium'
            type={state === 'Send OTP' ? 'button' : 'submit'}
          >
            {state === 'Send OTP' ? 'Send OTP' : 'Verify OTP'}

          </button>
        </form>
      </div>
    </div>
  )
}


export default EmailVerify
