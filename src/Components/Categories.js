import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { Categoriescards, Mobilecategoriescards } from './Productcards.js';
import { IoChevronForwardOutline } from "react-icons/io5";
import { IoChevronBack } from "react-icons/io5";

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeButtonIndex, setActiveButtonIndex] = useState(null);
  const [category, setCategory] = useState('Apartments');

  const active = {
    backgroundColor: '#FEBD69',
    border: "black 1px solid",
    fontWeight: "bold",
    borderRadius: "8px",
    padding: "10px 15px",
    color: "black",
  };
  const inactive = {
    fontWeight: "bold",
    color: "#646161",
  };

  const handleCategories = (index) => {
    setActiveButtonIndex(index);
  }
  const handleMobileCategories = (number) => {
    setActiveButtonIndex(number);
  }

  let universities = JSON.parse(localStorage.getItem("universities"));

  if (!universities) {
    universities = {
      label: "University of Benin, Benin-city",
      value: "University of Benin, Benin-city"
    };
    localStorage.setItem("universities", JSON.stringify(universities));
  }

  const API_KEY = {
    APARTMENTS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Apartments`,
    PHONES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Phones`,
    BEDS_AND_FURNITURES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Beds and Furnitures`,
    LAPTOPS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Laptops`,
    GENERATORS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Generators`,
    POTS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Pots`,
    DISHES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Dishes`,
    WATCHES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Watches`,
    PLAYSTATION_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Playstation`,
    GAMES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Games`,
    TV_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Tv`,
    GOTV_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Gotv`,
    DSTV_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Dstv`,
    TRICYCLE_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Tricycle`,
    CARS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Cars`,
    TUTORIALS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Tutorials`,
    HAIRS_AND_WIGS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Hairs and Wigs`,
    CLOTHES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Clothes`,
    ELECTRICAL_APPLIANCES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Electrical Appliances`,
    TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Textbooks, Handouts and Materials`,
    ALL_PRODUCTS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}`,
  };

  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

  const fetchCategories = async (category, categoryApi) => {
    try {
      const response = await axios.get(categoryApi);
      await sendSearchKeyword(category);
      setCategory(category)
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
    <div className='container'>
      <section className='container my-2 mx-4 p-2 flex justify-between gap-2 max-lg:hidden'>
        <div className='mt-[15px]'>
          <div className='flex flex-col gap-1 bg-white justify-center p-2 rounded-md'>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Apartments", API_KEY.APARTMENTS_API_KEY) }} className='text-sm'><strong>Apartments</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Phones", API_KEY.PHONES_API_KEY) }} className='text-sm'><strong>Phones</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Laptops", API_KEY.LAPTOPS_API_KEY) }} className='text-sm'><strong>Laptops</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Beds", API_KEY.BEDS_AND_FURNITURES_API_KEY) }} className='text-sm'><strong>Beds and Furnitures</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Clothes", API_KEY.CLOTHES_API_KEY) }} className='text-sm'><strong>Clothes</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Hairs", API_KEY.HAIRS_AND_WIGS_API_KEY) }} className='text-sm'><strong>Hairs and Wigs</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Tutorials", API_KEY.TUTORIALS_API_KEY) }} className='text-sm'><strong>Tutorials</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Generators", API_KEY.GENERATORS_API_KEY) }} className='text-sm'><strong>Generators</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Pot", API_KEY.POT_API_KEY) }} className='text-sm'><strong>Pot</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Dishes", API_KEY.DISHES_API_KEY) }} className='text-sm'><strong>Dishes</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Watches", API_KEY.WATCHES_API_KEY) }} className='text-sm'><strong>Watches</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Playstation", API_KEY.PLAYSTATION_API_KEY) }} className='text-sm'><strong>Playstation</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Games", API_KEY.GAMES_API_KEY) }} className='text-sm'><strong>Games</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Tv", API_KEY.TV_API_KEY) }} className='text-sm'><strong>Tv</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Gotv", API_KEY.GOTV_API_KEY) }} className='text-sm'><strong>Gotv</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Dstv", API_KEY.DSTV_API_KEY) }} className='text-sm'><strong>Dstv</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Tricycle", API_KEY.TRICYCLE_API_KEY) }} className='text-sm'><strong>Tricycle</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Cars", API_KEY.CARS_API_KEY) }} className='text-sm'><strong>Cars</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Electriacal Applsinces", API_KEY.ELECTRICAL_APPLIANCES_API_KEY) }} className='text-sm'><strong>Electrical Appliances</strong></NavLink></p>
            <p className='homepage-hot-categories'><NavLink onClick={() =>
              { fetchCategories("Textbooks", API_KEY.TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY) }} className='text-sm'><strong>Textbooks, Handouts and Materials</strong></NavLink></p>
            <p className='bg-black text-center text-[#C0C0C0]'><NavLink onClick={() =>
              { fetchCategories("Textbooks", API_KEY.TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY) }} className=''><strong>See more...</strong></NavLink></p>
          </div>
        </div>
        <div className='w-[100%] flex-wrap flex justify-center'>
          <Categoriescards />
        </div>
      </section>
      <section className='w-[100%] hidden max-lg:flex flex-col m-2 p-2  justify-center items-center gap-2'>
        <div className='mt-[15px]'>
        <div className= 'dropdown mt-[-0.38rem]'>
        <button
          className=' btn btn-secondary dropdown-toggle  dropdown-toggle-no-caret border-none'
          type='button'
          id='dropdownMenuButton1'
          data-bs-toggle='dropdown'
          aria-expanded='false'
        >
            <div className='flex  flex-col gap-1 justify-start items-start text-[#FFD700] p-2  bg-gray-500 shadow-lg'>
            <strong>{category} v</strong>
          </div>
        </button>
        <ul className='dropdown-menu' aria-labelledby='dropdownMenuButton1'>
          <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Apartments", API_KEY.APARTMENTS_API_KEY) }} className='text-sm'><strong>Apartments</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Phones", API_KEY.PHONES_API_KEY) }} className='text-sm'><strong>Phones</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Laptops", API_KEY.LAPTOPS_API_KEY) }} className='text-sm'><strong>Laptops</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Beds", API_KEY.BEDS_AND_FURNITURES_API_KEY) }} className='text-sm'><strong>Beds and Furnitures</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Clothes", API_KEY.CLOTHES_API_KEY) }} className='text-sm'><strong>Clothes</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Hairs", API_KEY.HAIRS_AND_WIGS_API_KEY) }} className='text-sm'><strong>Hairs and Wigs</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Tutorials", API_KEY.TUTORIALS_API_KEY) }} className='text-sm'><strong>Tutorials</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Generators", API_KEY.GENERATORS_API_KEY) }} className='text-sm'><strong>Generators</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Pot", API_KEY.POT_API_KEY) }} className='text-sm'><strong>Pot</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Dishes", API_KEY.DISHES_API_KEY) }} className='text-sm'><strong>Dishes</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Watches", API_KEY.WATCHES_API_KEY) }} className='text-sm'><strong>Watches</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Playstation", API_KEY.PLAYSTATION_API_KEY) }} className='text-sm'><strong>Playstation</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Games", API_KEY.GAMES_API_KEY) }} className='text-sm'><strong>Games</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Tv", API_KEY.TV_API_KEY) }} className='text-sm'><strong>Tv</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Gotv", API_KEY.GOTV_API_KEY) }} className='text-sm'><strong>Gotv</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Dstv", API_KEY.DSTV_API_KEY) }} className='text-sm'><strong>Dstv</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Tricycle", API_KEY.TRICYCLE_API_KEY) }} className='text-sm'><strong>Tricycle</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Cars", API_KEY.CARS_API_KEY) }} className='text-sm'><strong>Cars</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Electriacal Applsinces", API_KEY.ELECTRICAL_APPLIANCES_API_KEY) }} className='text-sm'><strong>Electrical Appliances</strong></NavLink></li>
            <li className='homepage-hot-categories text-white'><NavLink onClick={() =>
              { fetchCategories("Textbooks", API_KEY.TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY) }} className='text-sm'><strong>Textbooks, Handouts and Materials</strong></NavLink></li>
            <li className='bg-white text-center text-[#C0C0C0]'><NavLink onClick={() =>
              { fetchCategories("Textbooks", API_KEY.TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY) }} className=''><strong>See more...</strong></NavLink></li>
          
        </ul>
      </div>

        </div>
        <div className='w-[100%] flex-wrap flex justify-center items-center'>
          <Mobilecategoriescards />
        </div>
      </section>
      <div className='flex justify-end max-lg:hidden items-center gap-4 m-4'>
        <div className='flex justify-center items-center gap-4 '>
          <button><IoChevronBack className='categories-react-icons-arrow' /></button>
          {[...Array(9).keys()].map(index => (
            <button
              key={index}
              onClick={() => handleCategories(index)}
              style={activeButtonIndex === index ? active : inactive}
            >
              1
            </button>
          ))}
          <button><IoChevronForwardOutline className='categories-react-icons-arrow' /></button>
        </div>
        <div className='flex justify-center items-center gap-4 '>
          <p className='text-[8px] text-[#FEBD69]'>Go to page</p>
          <input className='p-2 rounded-md w-[12%] ' />
          <button className='bg-white p-2 rounded-md '>Go</button>
        </div>
      </div>
      
      <div className='hidden justify-end max-lg:flex items-center gap-2 m-2'>
        <div className='flex justify-start items-center gap-2 text-[8px] '>
          <button><IoChevronBack className='categories-react-icons-arrow' /></button>
          <button
              onClick={() => handleMobileCategories('1')}
              style={activeButtonIndex === '1' ? active : inactive}
            >
              1
            </button>
          <button
              onClick={() => handleMobileCategories('2')}
              style={activeButtonIndex === '2' ? active : inactive}
            >
              2
            </button>
          <button
              onClick={() => handleMobileCategories('3')}
              style={activeButtonIndex === '3' ? active : inactive}
            >
              3
            </button>
          <button
              onClick={() => handleMobileCategories('4')}
              style={activeButtonIndex === '4' ? active : inactive}
            >
              4
            </button>
          <button
              onClick={() => handleMobileCategories('5')}
              style={activeButtonIndex === '5' ? active : inactive}
            >
              5
            </button>
          <button
              onClick={() => handleMobileCategories('6')}
              style={activeButtonIndex === '6' ? active : inactive}
            >
              6
            </button>
          <button
              onClick={() => handleMobileCategories('7')}
              style={activeButtonIndex === '7' ? active : inactive}
            >
              7
            </button>
          <button
              onClick={() => handleMobileCategories('8')}
              style={activeButtonIndex === '8' ? active : inactive}
            >
              8
            </button>
          <button
              onClick={() => handleMobileCategories('9')}
              style={activeButtonIndex === '9' ? active : inactive}
            >
              9
            </button>
          <button><IoChevronForwardOutline className='categories-react-icons-arrow' /></button>
        </div>
        <div className='flex justify-center items-center gap-2 '>
          <p className='text-[8px] text-[#FEBD69]'>Go to page</p>
          <input className='p-2 rounded-md w-[25%] ' />
          <button className='bg-white p-1 rounded-md '>Go</button>
        </div>
      </div>
    </div>
  )
}

export default Categories;
