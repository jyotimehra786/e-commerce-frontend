import { Link } from 'lucide-react';
import React from 'react'
import {FaCartArrowDown,FaHeart,FaShare} from 'react-icons/fa';

const Productseller = (props) => {
  return (
    <div>
      
          
            <div className='product'>
            <div className='product-img'>
              <img  src={props.img}/><div className='sale-icon'><i><FaHeart /></i>
              <br></br>
              <i><FaShare /></i></div></div>
              <div className='product-detail'>
              <p>{props.brand}</p>
              <h5>{props.product}</h5>
              <p>{props.price}</p>
              
              <button className='cartBtn'><FaCartArrowDown />  ADD TO CART</button></div>
            </div>
      
           
            
          
      
    </div>
  )
}

export default Productseller
