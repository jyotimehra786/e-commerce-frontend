import React from 'react'
import {FaInstagram,FaTwitter,FaFacebook,FaLinkedinIn} from 'react-icons/fa';
import { Link } from 'react-router-dom'

const Footer = () => {
    
  return (
    <div>
         <footer className="footer">
    <div className="footer-container">
      
      
      <div className="footer-section">
        <h1 className="logo">𝘚𝘩𝘰𝘱𝘚𝘮𝘢𝘳𝘵𝘈𝘐</h1>
        <p>Your intelligent shopping companion. Smarter, Faster, Easier.</p>
        <div className='insta'>
        <i className='insta-icon'><FaInstagram/></i><i className='twitter'><FaTwitter/></i> <i className='facebook'><FaFacebook/></i> <i className='linkedin'><FaLinkedinIn/></i>
        </div>
        
      </div>

     
      <div className="footer-section">
        <h2>Quick Links</h2>
        <ul>
          <li><Link to='/'>Home</Link></li>
          <li><Link to="/trend">Trend</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><a href="#">Categories</a></li>
          <li><Link to="/about">About</Link></li>
          <li><a href="#">Order</a></li>
          
        </ul>
      </div>
      <div className="footer-section">
        <h2>Support</h2>
        <ul>
          <li><a href="#">Help Center</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Service</a></li>
        </ul>
      </div>

      
      <div className="footer-section">
        <h2>Locations</h2>
        <ul>
          <li><a href="#">New Delhi</a></li>
          <li><a href="#">Mumbai</a></li>
          <li><a href="#">Kolkata</a></li>
        </ul>
      </div>

    </div>

    <div className="footer-bottom">
      © 2025 ShopSmart AI By JYOTI MEHRA .  All rights reserved.
      
     
    </div>
  </footer>

    
    
   
    </div>
  )
}

export default Footer
