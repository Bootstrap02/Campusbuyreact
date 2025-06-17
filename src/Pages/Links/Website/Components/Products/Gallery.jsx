import React from "react";
import images from "../Constant/Images";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link, useNavigate } from "react-router-dom";

const Gallery = () => {
  const navigate= useNavigate();
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3, // Number of slides to show at a time
    slidesToScroll: 1, // Number of slides to scroll
    autoplay: true, // Add this line
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const moveForward = async(product, title) => {
    await localStorage.setItem('product', JSON.stringify(product));
    await navigate(`/product/${title}`);
  };

  return (
    <div className="p-4">
      <Slider {...settings}>
        {images.Houses.map((image, index) => (
          <Link onClick={() => moveForward(image, image.title)} key={index + 1} className="m-8 max-lg:m-2 max-lg:p-2 px-4">
            <h3 className=" text-bold">{image.title}</h3>
             <div className="w-[70%] h-[70%]">
            <img
              src={image.image}
              alt={image.title}
            /></div>
           <div className=" flex flex-col gap-4">
           <h2 className="text-bold text-2xl text-[#00FF00]">{image.price}</h2>
            <h3>{image.description}</h3>
            <h4 className="text-bold text-xl text-[#00FF00] ">{image.location}</h4>
           </div>
          </Link>
        ))}
      </Slider>
    </div>
  );
};

export default Gallery;
