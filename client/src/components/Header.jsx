import React, { useContext} from 'react'
import { useNavigate } from 'react-router-dom';
import { hello_robot, robot_cute1 } from '../assets/assets.js';
import { AppContext } from '../context/AppContext.jsx';

const Header = () => {

    const {userData} = useContext(AppContext);
    const navigate = useNavigate();
    

    return (
        <div className='flex flex-col items-center justify-center mt-10 space-y-4 text-center px-4'>
            
            {userData ? <img src={robot_cute1} alt="hello" className='w-60 h-60  mb-6' /> : <img src={hello_robot} alt="hello" className='w-60 h-60  mb-6' />}
            <h1 className=' text-gray-950 flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>Hey {userData ? userData.name : 'Developer'} ! </h1>
            <h2 className=' text-gray-800 text-3xl font-semibold sm:text-5xl mb-4'>Welcome to our app</h2>
            <p className=' text-gray-700 mb-8 max-w-md ' >Let's start with a quick product tour and we'll have you up and running in no time!</p>


            <button
                type="button"
                aria-label="Get started"
                className="relative inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white font-medium rounded-full shadow-lg transform transition hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-200"
                onClick={() => navigate('/login')}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
                <span>Get Started</span>
            </button>
        </div>
    )
}

export default Header
