import { Link } from "react-router-dom";
import React from 'react';
import { FaBars, FaSearchengin, FaShoppingBag, FaUserLock } from 'react-icons/fa';

export default function Navbar() {
  return (
    <div className="navbar-search">
      
      <div className="nav-first">
        <h2><FaShoppingBag /> 𝘚𝘩𝘰𝘱𝘚𝘮𝘢𝘳𝘵𝘈𝘐</h2>
        
        <div className="searchvar">
          <button><FaSearchengin /></button>
          <input type="text" id="searchInput" placeholder="Search Product" />
        </div>

        <div className="login">
          <Link to="/login">Login <FaUserLock /></Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>

      <div className="nav-second">
        <input type="checkbox" className="toggler" id="toggler" />
        <label htmlFor="toggler" className="bar-icon">
          <FaBars />
        </label>
        
        <div className="sec-content">
          <Link to="/">Home</Link>
          <Link to="/trend">Trend</Link>
          <Link to="/shop">Shop</Link>

          <div className="dropdown">
            <a>Categories</a>
            <div className="dropdown-content">
              <a>Fashion</a>
              <a>Electronics</a>
              <a>Home & Furniture</a>
              <a>Mobiles</a>
              <a>Beauty, Toys & more</a>
            </div>
          </div>

          <Link to="/about">About</Link>
        </div>
      </div>

    </div>
  );
}
