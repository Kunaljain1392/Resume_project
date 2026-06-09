import React, { createContext, useEffect, useState } from "react";
import axiosInstance from "../utils/axioInstance";
import { API_PATHS } from "../utils/apipath";


export const UserContext = createContext()


const UserProvier = ({children}) => {
    const [user, SetUser] = useState(null);
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        if(user) return

        const accessToken = localStorage.getItem('token')
        if(!accessToken) {
            setLoading(false)
            return
        }
        const fetchUser = async ()=>{
            try {
                const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE)
                SetUser(response.data)
            } catch (error) {
                console.error('User not Authenticated', error)
                clearUser()
            }
            finally {
                setLoading(false)
            }
        };
        fetchUser();
    }, []);

    const updateUser = (userData) => {
        SetUser(userData)
        localStorage.setItem('token', userData.token)
        setLoading(false)
    }

    const clearUser = () => {
        SetUser(null)
        localStorage.removeItem('token')
    }

    return (
        <UserContext.Provider value={{user, loading, updateUser, clearUser}} >
            {children}
        </UserContext.Provider>
    )

}

export default UserProvier;