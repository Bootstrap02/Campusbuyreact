import React, { useState } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux'; 
import { Categoriesmodal } from '../Modals/General/Categories.js';
import { Mediumloaders } from '../Modals/Loaders';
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
  <div className="w-[100%] text-white flex flex-wrap  justify-between bg-[black] rounded-md ">
      {Mobile.slice(0, 10).map((mobile) => (
        <NavLink onClick={()=>{fetchCategories(mobile.title, `${mobile.API}university=${universities.value}&category=${mobile.title}`)}} className=" w-[15%] " key={mobile.title}>
            <div className="" key={mobile.title} >
              <div className="flex flex-col gap-2 m-2 p-1 ">
                <img src={mobile.image} alt={mobile.title} width={25} />
                <strong className='text-[8px]'>{mobile.title}</strong>
              </div>
            </div>
        
        </NavLink>
      ))}
  </div>
);
};

export const Searchcategories = () => {
  const [categories, setCategories] = useState(false);
  const [loader, setLoader] = useState(false);

  const universities = JSON.parse(localStorage.getItem('universities'));

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const openCategories= ()=>{
    setCategories(true)
  };
  const closeCategories= ()=>{
    setCategories(false)
  };
  const openLoader= ()=>{
    setLoader(true)
  };
  const closeLoader= ()=>{
    setLoader(false)
  };
  const API_KEY = {
    APARTMENTS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Apartments`,
    PHONES_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Phones`,
    BEDS_AND_FURNITURES_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Beds and Furnitures`,
    LAPTOPS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Laptops`,
    GENERATORS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Generators`,
    POTS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Pots`,
    DISHES_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Dishes`,
    WATCHES_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Watches`,
    PLAYSTATION_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Playstation`,
    GAMES_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Games`,
    TV_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Tv`,
    GOTV_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Gotv`,
    DSTV_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Dstv`,
    TRICYCLE_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Tricycle`,
    CARS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Cars`,
    TUTORIALS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Tutorials`,
    HAIRS_AND_WIGS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Hairs and Wigs`,
    CLOTHES_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Clothes`,
    ELECTRICAL_APPLIANCES_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Electrical Appliances`,
    TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY: `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Textbooks, Handouts and Materials`,
  };


const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

const fetchCategories = async (category, categoryApi) => {
  openLoader();
  closeCategories();
  try {
      console.log(categoryApi)
      console.log(universities.value)
    const response = await axios.get(categoryApi);
    await sendSearchKeyword(category);
    console.log(response.data)
    closeLoader();
    await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
    navigate(`/search/${universities.value}/${category}`);
  } catch (error) {
    console.error('Error fetching categories:', error);
    alert("No Products in this category yet")
    // Handle error as needed
  }
};

return (
  <div className='container'>
          <div className='flex flex-col gap-1 bg-white justify-center p-2 rounded-md'>
          <p className='homepage-hot-categories'><NavLink onClick={() =>
            { fetchCategories("Clothes", API_KEY.CLOTHES_API_KEY) }} className='text-sm'><strong>Clothes</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Apartments", API_KEY.APARTMENTS_API_KEY) }} className='text-sm'><strong>Apartments</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Phones", API_KEY.PHONES_API_KEY) }} className='text-sm'><strong>Phones</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Laptops", API_KEY.LAPTOPS_API_KEY) }} className='text-sm'><strong>Laptops</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Beds", API_KEY.BEDS_AND_FURNITURES_API_KEY) }} className='text-sm'><strong>Beds and Furnitures</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Hairs", API_KEY.HAIRS_AND_WIGS_API_KEY) }} className='text-sm'><strong>Hairs and Wigs</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Tutorials", API_KEY.TUTORIALS_API_KEY) }} className='text-sm'><strong>Tutorials</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Generators", API_KEY.GENERATORS_API_KEY) }} className='text-sm'><strong>Generators</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Pot", API_KEY.POTS_API_KEY) }} className='text-sm'><strong>Pot</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Dishes", API_KEY.DISHES_API_KEY) }} className='text-sm'><strong>Dishes</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Watches", API_KEY.WATCHES_API_KEY) }} className='text-sm'><strong>Watches</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Playstation", API_KEY.PLAYSTATION_API_KEY) }} className='text-sm'><strong>Playstation</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Tricycle", API_KEY.TRICYCLE_API_KEY) }} className='text-sm'><strong>Tricycle</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Cars", API_KEY.CARS_API_KEY) }} className='text-sm'><strong>Cars</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Electrical Appliances", API_KEY.ELECTRICAL_APPLIANCES_API_KEY) }} className='text-sm'><strong>Electrical Appliances</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Textbooks", API_KEY.TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY) }} className='text-sm'><strong>Textbooks, Handouts and Materials</strong></NavLink></p>
            <p className='bg-black text-center text-[#C0C0C0]'><NavLink  onClick={openCategories } className=''><strong>See more...</strong></NavLink></p>
          </div>
          {categories &&  <div className='container rounded-md flex justify-center ' style={{position:'fixed', top:'10%', left:'0', zIndex:'4000', height: '500px', width: '100%'}}> <Categoriesmodal closeModal={closeCategories} fetchCategories={fetchCategories}/></div>}
        {loader &&  <div className='container rounded-md flex justify-center ' style={{position:'fixed', top:'60%', left:'50%', zIndex:'5000'}}> <Mediumloaders /></div>}
        </div>
);
};
