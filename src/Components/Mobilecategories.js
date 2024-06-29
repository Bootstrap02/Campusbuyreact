import React from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux'; 
import images from "../Constants/images";
import { Mobile } from "../Constants/Hardjson.js";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const Mobilecategories = () => {
    
    const universities = JSON.parse(localStorage.getItem('universities'));

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const settings = {
        dots: true,
        infinite: true,
        speed: 100,
        slidesToScroll: 2,
        speed: 1000, // 1 second movement speed
        autoplay: true, // Enable autoplay
        autoplaySpeed: 3000, // Autoplay speed in milliseconds (e.g., 3000 milliseconds = 3 seconds)
        slidesToShow: 3, // Adjust this value as needed
        responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 2,
              speed: 100,
            },
          },
          {
            breakpoint: 576,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 2,
              speed: 100,
            },
          },
        ],
      };
      

  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

  const fetchCategories = async (category, categoryApi) => {
    try {
        console.log(categoryApi)
        console.log(universities.value)
      const response = await axios.get(categoryApi);
      await sendSearchKeyword(category);
      console.log(response.data)
      await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
      navigate(`/search/${universities.value}/${category}`);
    } catch (error) {
      console.error('Error fetching categories:', error);
      alert("No Products in this category yet")
      // Handle error as needed
    }
  };

  return (
    <div className="w-[100%] p-2 text-sm text-white bg-[#22395D] rounded-lg ">
      <Slider {...settings}>
        {Mobile.map((mobile) => (
          <NavLink onClick={()=>{fetchCategories(mobile.title, `${mobile.API}university=${universities.value}&category=${mobile.title}`)}} className="" key={mobile.title}>
            <div className="flex flex-col gap-3 justify-center items-center  m-1 " key={mobile.title}>
                <div className="w-[50px] h-[40px]"> <img src={mobile.image} alt={mobile.title} width={40} height={40}/></div>     
                 <p><strong>{mobile.title}</strong></p>
            </div>
          </NavLink>
        ))}
      </Slider>
    </div>
  );
};

export const Searchmobilecategories = () => {
    
  const universities = JSON.parse(localStorage.getItem('universities'));

  const dispatch = useDispatch();
  const navigate = useNavigate();
    

const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

const fetchCategories = async (category, categoryApi) => {
  try {
      console.log(categoryApi)
      console.log(universities.value)
    const response = await axios.get(categoryApi);
    await sendSearchKeyword(category);
    console.log(response.data)
    await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
    navigate(`/search/${universities.value}/${category}`);
  } catch (error) {
    console.error('Error fetching categories:', error);
    alert("No Products in this category yet")
    // Handle error as needed
  }
};

return (
  <div className="w-[100%] p-2 text-sm my-2 text-black flex gap-2 flex-wrap  justify-center bg-[#f5f5f5] rounded-lg ">
      {Mobile.slice(0, 6).map((mobile) => (
        <NavLink onClick={()=>{fetchCategories(mobile.title, `${mobile.API}university=${universities.value}&category=${mobile.title}`)}} className=" w-[30%] " key={mobile.title}>
            <div className="" key={mobile.title}>
              <div className="flex flex-col gap-2 m-2 p-1 ">
                <img src={mobile.image} alt={mobile.title}  />
                <strong>{mobile.title}</strong>
              </div>
            </div>
        
        </NavLink>
      ))}
  </div>
);
};

export const Searchcategories = () => {
    
  const universities = JSON.parse(localStorage.getItem('universities'));

  const dispatch = useDispatch();
  const navigate = useNavigate();
    

const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

const fetchCategories = async (category, categoryApi) => {
  try {
      console.log(categoryApi)
      console.log(universities.value)
    const response = await axios.get(categoryApi);
    await sendSearchKeyword(category);
    console.log(response.data)
    await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
    navigate(`/search/${universities.value}/${category}`);
  } catch (error) {
    console.error('Error fetching categories:', error);
    alert("No Products in this category yet")
    // Handle error as needed
  }
};

return (
  <div className="w-[100%] p-2 border-2  text-sm text-black flex gap-2 flex-wrap m-2 justify-center bg-[#f5f5f5] rounded-lg ">
      {Mobile.slice(0, 3).map((mobile) => (
        <NavLink onClick={()=>{fetchCategories(mobile.title, `${mobile.API}university=${universities.value}&category=${mobile.title}`)}} className="w-[30%]" key={mobile.title}>
            <div className="" key={mobile.title}>
              <div className="flex flex-col gap-2  p-1 text-[8px] ">
                <img src={mobile.image} alt={mobile.title} width={40} />
                <strong>{mobile.title}</strong>
              </div>
            </div>
        
        </NavLink>
      ))}
  </div>
);
};
