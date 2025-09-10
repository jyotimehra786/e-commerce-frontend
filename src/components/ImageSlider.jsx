
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


const ImageSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: false
  };

  const images = [
    "https://wokiee-demos.myshopify.com/cdn/shop/files/home1_01_9e9ee306-65ab-4e2e-9a19-c54fa8039f8a_x1024.png?v=1613745760",
    "https://wallpaperaccess.com/full/1496233.jpg",
    "https://mir-s3-cdn-cf.behance.net/project_modules/1400/264e3629894817.5609864fcd16d.png"
  ];

  return (
    <div className="slider-wrapper">
      <div className="slider-bg">
        <Slider {...settings}>
          {images.map((img, index) => (
            <div key={index}>
              <img src={img} alt={`Slide ${index}`} className="slider-image" />
            </div>
          ))}
        </Slider>
      </div>

    
      <div className="slider-overlay">
        <h1 className="slider-heading">
          Welcome to <span>SmartShop AI</span> — Your Intelligent Shopping Companion!
        </h1>
        <p className="slider-subtext">
          Discover AI-powered deals, personalized recommendations, and smart savings – all in one place.
        </p>
        <button className="slider-button">Explore Now</button>
      </div>
    </div>
  );
};

export default ImageSlider;
