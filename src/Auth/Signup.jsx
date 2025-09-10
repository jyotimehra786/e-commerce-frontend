import { useState } from 'react';
import React from 'react'
import {FaUser, FaLock} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Signup = () => {
  const[email,setEmail]=useState('')
      const [password, setPassword]= useState('')
  
      const SubmitHandler = (e)=>{
        e.preventDefault()
        console.log("email is",email)
              console.log("password is ",password)
             
            
      }
      
  return (
    <div>
       <div className="wrapper">
      
      <span className="bg-animate"></span>
      
      <div className="form-box login">
          <h2>Sign Up</h2>
          <form onSubmit={(e)=>{
             SubmitHandler(e)
             setEmail('')
        setPassword('')
          }}>
              <div className="input-box">
                  <input value={email} onChange={(e)=>{setEmail(e.target.value)}}  type="Email" required/>
                  <label>Email</label>
                  <i className=''><FaUser/></i>
              </div>
              <div className="input-box">
                  <input value={password} onChange={(e)=>{setPassword(e.target.value)}}  type="password" required />
                  <label>password</label>
                  <i className=''><FaLock/></i>
              </div>
              <button type="submit" className="btn">Login</button>
              <div className="logreg-link">
                  <p> have an account ? <Link to={'/login'} className="register-link">Login</Link></p>
              </div>
          </form>
      </div>
      
      
      
          </div>

      
    </div>
  )
}

export default Signup
