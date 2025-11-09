import React, { useEffect, useContext } from 'react';
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import { AppContext } from '../context/AppContext';


const Home = () => {

  const { getUserData } = useContext(AppContext);

  useEffect(() => {
    console.log("🏁 Home page loaded — calling getUserData()");
    getUserData(); // 🔥 backend theke user data fetch hobe ekhane
  }, []);
  
  return (
    <div>
      <Navbar/>
      <Header/>
    </div>
  )
}

export default Home
