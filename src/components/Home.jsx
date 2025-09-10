
import React from 'react'
import {FaCartArrowDown,FaHeart,FaShare} from 'react-icons/fa';
import ImageSlider from './ImageSlider'
import Trend from './Trend';

import Productseller from './Productseller';

export default function Home() {

  const products=[
    {
      "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/Premier_Cropped_Skinny_Jean_13_2048x2048_dab3dc7a-ea19-4476-8f0b-431b4317bff8_253x.jpg?v=1626266572",
      "brand":"GAP",
      "product":"Premier Cropped Skinny Jean",
      "price":"$375.00",


    },{
      "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/Featherweight_Pima_Hoodie_4_2048x2048_4a6d6aad-3619-4140-be98-998454c3287d_253x.jpg?v=1626265140",
      "brand":"GAP",
      "product":"Premier Cropped Skinny Jean",
      "price":"$375.00",},
      {
        "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/Relaxed-FitCottonShirt_4_253x.jpg?v=1626266842",
        "brand":"GAP",
        "product":"Premier Cropped Skinny Jean",
        "price":"$375.00",},
        {
          "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/TailoredFitMesh-PanelPolo_4_253x.jpg?v=1626266062",
          "brand":"GAP",
          "product":"Premier Cropped Skinny Jean",
          "price":"$375.00",},
          {
            "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/SlimFitCottonOxfordShirt_253x.jpg?v=1626290189",
            "brand":"GAP",
            "product":"Premier Cropped Skinny Jean",
            "price":"$375.00",},
            {
              "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/Faxon_Chambray_Low-Top_Sneaker_Featured_2048x2048_45918428-ab1d-40aa-988f-8543c7fa8bd8_253x.jpg?v=1626263765",
              "brand":"GAP",
              "product":"Premier Cropped Skinny Jean",
              "price":"$375.00",},
              {
                "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/Viscose-CashmereScarf_1_600x.jpg?v=1626266964",
                "brand":"GAP",
                "product":"Premier Cropped Skinny Jean",
                "price":"$375.00",},
                {
                  "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/PlaidCottonOxfordShirt_8_253x.jpg?v=1626264687",
                  "brand":"GAP",
                  "product":"Premier Cropped Skinny Jean",
                  "price":"$375.00",},
                 
              
            
            

  ]
  return (
    <div>
      

      {
     
    < ImageSlider />

   

    }
    <div className='cards'>
      <div className='card1'>
        <div className='card1-img'>
        <img src='https://wokiee-demos.myshopify.com/cdn/shop/files/demo01_03_324x.jpg?v=1614290467' className="product-image"/>
        <button className='saleBtn'>SALE</button></div>

        <div className='card1-img'>
        <img src='https://wokiee-demos.myshopify.com/cdn/shop/files/demo01_04_324x.jpg?v=1614290467' className="product-image"/>
        <button className='saleBtn'>NEW</button></div>
       
      </div>
      <div className='card2'>
        <img src='https://wokiee-demos.myshopify.com/cdn/shop/files/demo01_06_324x.jpg?v=1614290467' className="card2-image"/>
        <button className='saleBtn2'>WOMEN</button>
      </div>
      <div className='card3-main'>
      <div className='card3'>
      <div className='card1-img'>
        <img src='https://wokiee-demos.myshopify.com/cdn/shop/files/demo01_05_324x.jpg?v=1614290467' className="product-image"/>
        <button className='saleBtn'>MEN</button>
        </div>

        <div className='card1-img'>
        <img src='https://wokiee-demos.myshopify.com/cdn/shop/files/demo01_07_324x.jpg?v=1614290467' className="product-image"/>
        <button className='saleBtn'>ACCESSORIES</button></div>
      </div>

      <div className='card3-main-img'>
        <img src='https://wokiee-demos.myshopify.com/cdn/shop/files/demo01_08_667x.jpg?v=1614290467' className="card3-img"/>
        <button className='card3Btn'>SHOES</button></div>
      </div>
    </div>
    <div className='seller'>
          <h2>BEST SELLER</h2>
          <p>TOP PRODUCTS OF THIS WEEK</p>
          </div>
 <div className="seller-products">
      {
        products.map(function(elem,idx){
          return <Productseller kay={idx} img={elem.img} brand={elem.brand} product={elem.product} price={elem.price} />
        })
      }</div>
  <div className='new-collection'>
            <div className='new-collection1'>
              <div className='collection-img'><img src='https://img.freepik.com/free-photo/smiling-young-woman-with-shopping-bags-against-purple-backdrop_23-2148101606.jpg?t=st=1745158600~exp=1745162200~hmac=027ddd4b26692d913e71d7de2527f33d4633671a45680923db6d733830fd2cc7&w=996'/><div className='collection-content'><h4>AUTUMN 2025</h4><h2>NEW ARRIVALS</h2></div></div>
             </div>
      
           <div className='new-collection1'>
             <div className='collection-img'><img src='https://wokiee-demos.myshopify.com/cdn/shop/files/demo01_11_324x.png?v=1614290510'/><div className='collection-content'><h4>NEW COLLECTION</h4><h2 className='streetstyle'>STREETSTYLE</h2></div></div>
           </div>
      
            <div className='new-collection1'>
              <div className='collection-img'><img src='https://img.freepik.com/free-photo/woman-yellow-jacket-front-view-black-friday-concept_23-2148674136.jpg?t=st=1745158708~exp=1745162308~hmac=80c347d7f2ae1a4fb7e543e680553fb615e64b4dd6e35abf316f044c2742bbb7&w=740'/><div className='collection-content'><h4>GREAT SUMMER CLEARANCE SALES</h4><h2 className='off'>GET UP TO <span>70% OFF</span></h2></div></div>
        </div>
    </div>
    {<Trend />}
    </div>
  )
}

