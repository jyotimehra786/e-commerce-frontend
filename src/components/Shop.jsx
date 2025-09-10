import React from 'react'
import Productseller from './Productseller'

const Shop = () => {
    const products=[
        {
          "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/Premier_Cropped_Skinny_Jean_13_2048x2048_dab3dc7a-ea19-4476-8f0b-431b4317bff8_253x.jpg?v=1626266572",
          "brand":"GAP",
          "product":"Premier Cropped Skinny Jean",
          "price":"$375.00",
    
    
        },{
          "img":"https://wokiee-demos.myshopify.com/cdn/shop/products/Featherweight_Pima_Hoodie_4_2048x2048_4a6d6aad-3619-4140-be98-998454c3287d_253x.jpg?v=1626265140",
          "brand":"ZARA",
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
                     
                  
                
                
    
      ]
  return (
    <div>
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
    </div>
  )
}

export default Shop
