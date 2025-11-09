import { createContext, useState } from "react";
import { toast } from "react-toastify";
import { useEffect } from "react";
import axios from "axios";
export const AppContext = createContext();

export const AppContextProvider = (props) => {

    axios.defaults.withCredentials = true;//to send cookies with every request

    const backendURL = import.meta.env.VITE_BACKEND_URL;
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(false);

    const getAuthStatus = async () => {
        try {
            const { data } = await axios.get(`${backendURL}/api/auth/is-auth`, { withCredentials: true });
            if (data.success) {
                setIsLoggedIn(true);
                getUserData();
            }
            
        } catch (error) {
            toast.error(error.message);
            
        }
    }

    useEffect(() => {
        getAuthStatus();

    }, []);

    const getUserData = async () => {
        try {
            const { data } = await axios.get(`${backendURL}/api/user/data`, { withCredentials: true });

            data.success ? setUserData(data.userdata) : toast.error(data.message);
            console.log("Response from backend:", data);



        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong. Please try again.");

        }
    }

    const value = {
        backendURL,
        isLoggedIn, setIsLoggedIn,
        userData, setUserData,
        getUserData

    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
