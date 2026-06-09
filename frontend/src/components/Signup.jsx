import React from 'react'
import { authStyles as style } from '../assets/dummystyle'
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateEmail } from '../utils/helper';
import axiosInstance from '../utils/axioInstance';
import { API_PATHS } from '../utils/apipath';
import Input from './Inputs';
import { UserContext } from '../context/UserContext';
import { useState } from 'react';

const Signup = ({setCurrentPage}) => { 
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSingup = async (e)=>{
    e.preventDefault()
    if(!fullName) {
      setError("Plz enter FullName")
      return;
    }
    if(!validateEmail(email)) {
      setError('plz enter a validate email address')
      return;
    }
    if(!password) {
      setError('plz enter password')
      return;
    }

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: fullName,
        email,
        password
      })
      const token = response.data
      if(token) {
        localStorage.setItem('token', token)
        updateUser(response.data)
        navigate('/dashboard')
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Something went wrong, Please try again' )
    }
  }
  return (
    <div className={style.signupContainer} >
        <div className={style.headerWrapper} >
            <h3 className={style.signupTitle} >Create Account</h3>
            <p className={style.signupSubtitle} >Join thousand of professionals today</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSingup} className={style.signupForm} >
          <Input value={fullName} onChange={({target})=>setFullName(target.value)}
          label='Full Name'
          placeholder='Kunal Jain'
          type='text'/>

          <Input value={email} onChange={({target})=>setEmail(target.value)}
          label='Email'
          placeholder='email@example.com'
          type='email'/>

          <Input value={password} onChange={({target})=>setPassword(target.value)}
          label='Password'
          placeholder='Min 8 characters'
          type='password'/>
          {error && <div className={style.errorMessage} >{error}</div>}
          <button type='submit' className={style.signupSubmit} >Create Account</button>

          {/* FOOTER */}
          <p className={style.switchText} >
            Already have an account?{' '}
            <button type='button' className={style.signupSwitchButton} onClick={()=> setCurrentPage('login')}  >
              Sign In
            </button>
          </p>

        </form>
    </div>
  )
}

export default Signup
