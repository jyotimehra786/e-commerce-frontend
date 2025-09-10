import React, { useState } from 'react'
import {FaUser, FaLock} from 'react-icons/fa';
import { Link } from 'react-router-dom';


const Login = () => {

    const[email,setEmail]=useState('')
    const [password, setPassword]= useState('')

    const SubmitHandler = (e)=>{
      e.preventDefault()
      console.log("email is",email)
        console.log("password is ",password)
        alert("login Successful..!")
    }
    
  return (
    <div>
       <div className="wrapper">

<span className="bg-animate"></span>

<div className="form-box login">
    <h2>Login</h2>
    <form onSubmit={(e)=>{
        SubmitHandler(e)
        console.log(email)
        console.log(password)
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
            <p>Don't have an account ? <Link to={'/signup'} className="register-link">Sign Up</Link></p>
        </div>
    </form>
</div>



    </div>
    </div>
  )
}

export default Login
