import React, { useContext } from 'react';
import { logo } from '../assets/assets.js';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext.jsx';
import axios from 'axios';
import { toast } from 'react-toastify';


const Navbar = () => {

  const navigate = useNavigate();//hook
  const { userData, backendURL, setUserData, setIsLoggedIn } = useContext(AppContext);

  const logout = async () => {
    try {
        axios.defaults.withCredentials = true;//to send cookies
        console.log("🟡 Logging out...");
        const { data } = await axios.post(`${backendURL}/api/auth/logout`);
        console.log("🟢 Logout response:", data);
        data.success && setIsLoggedIn(false);//set login status to false
        data.success && setUserData(false);//clear user data on logout
        navigate('/login');//redirect to login page
      
    } catch (error) {
      toast.error(error.message);
      
    }
  }


  return (
    <div className="w-full flex items-center  p-4 bg-white shadow-md ">
      <div className="mx-4 flex-initial">
        <img src={logo} alt="Logo" className="w-28 sm:w-15 lg:w-10 left-3" />

      </div>
      <p className='text-gray-800 text-lg font-semibold sm:text-5lg mb-4'>AUTH</p>


      {userData ?
        <div className="ml-auto mr-4 w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-lg font-semibold cursor-pointer relative group">
          {userData?.name?.[0]?.toUpperCase()}

          {/* Dropdown menu */}
          <div className="absolute hidden group-hover:block top-full right-0 z-10 pt-2">
            <ul className=" bg-gray-300 shadow-lg rounded-md w-40 py-2 text-gray-800 border-2 border-gray-400">
              <li className="px-4 py-2 hover:bg-gray-400 cursor-pointer" onClick={logout}>Logout</li>
            </ul>
          </div>
        </div>


        :

        <div className=" flex-1 flex justify-end"
          onClick={() => navigate('/login')}>
          <button className="px-2 py-1 border border-blue-600 text-blue-600 rounded-[3px] hover:bg-blue-600 hover:text-white" >
            Login
          </button></div>

      }
    </div>
  );
};

export default Navbar;
