import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Categories from '../Components/Categories.js';
import { Trendingproducts, Latestproducts } from '../Components/Trendingproducts.js';

const Home = () => {
  let universities = JSON.parse(localStorage.getItem("universities"));

  if (!universities) {
    universities = {
      label: "University of Benin, Benin-city",
      value: "University of Benin, Benin-city"
    };
    localStorage.setItem("universities", JSON.stringify(universities));
  }

  useEffect(() => {
    const trendingProducts = async () => {
      try {
        const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${universities.value}&premiumServices=true`
        const response = await axios.get(TRENDING_PRODUCTS_API_KEY);
        const CLOTHES_API_KEY= `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=Clothes`
        const categoriesResponse = await axios.get(CLOTHES_API_KEY);
        if (response.data) {
          localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
        }
        if (categoriesResponse.data) {
          localStorage.setItem('categoriescard', JSON.stringify(categoriesResponse.data.data));
        }
       
      } catch (error) {
        if (error.response && error.response.status === 404) {
          localStorage.removeItem('trendingproducts');
        } else {
          console.error('Error fetching trending products:', error);
        }
      }
    };

    trendingProducts();
  }, []);

  

  return (
    <div className='container mb-[5rem]'>
     
      <div className='max-lg:hidden'>
  <h2 className='header text-xl my-4 text-white'><strong>Categories</strong></h2>
  <div style={{ height: '500px', overflowY: 'auto' }} className='container mb-4 max-lg:hidden'>
    <Categories className="" />
  </div>
 
      <br />
      <h2 className=' header text-xl my-4 text-white'><strong>Trending Products</strong></h2>
      <Trendingproducts className='mb-4'/>
      <br /> <br/>
      <h2 className=' header text-xl my-4 text-white'><strong>Latest Arrivals</strong></h2>
      <Latestproducts className='mb-4' />  
      </div>
      <div className='container hidden max-lg:block '>
      <h2 className=' header text-xl my-4 text-white'><strong>Categories</strong></h2>
      <div className='w-[100%] mb-4 '>
          <Categories className="" />
      </div>
      <br />
      <h2 className=' header text-xl my-4 text-white'><strong>Trending Products</strong></h2>
      <Trendingproducts className='mb-4'/>
      <br /> <br/>
      <h2 className=' header text-xl my-4 text-white'><strong>Latest Arrivals</strong></h2>
      <Latestproducts className='mb-4' />  
      </div>
      
    </div>
  )
}

export default Home;
