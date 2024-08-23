import React, {useState, useEffect} from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux'; 
import axios from 'axios';
import { Trendingproductscards, Mobiletrendingproductscards, Latestproductscards, Mobilelatestproductscards, Sellerproductcard, Otherproductcard } from './Productcards.js';



export const Trendingproducts = () => {
    const navigate = useNavigate();
  
    let universities = JSON.parse(localStorage.getItem("universities"));
  
    if (!universities) {
      universities = {
        label: "University of Benin, Benin-city",
        value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(universities));
    }
  
    useEffect(() => {
      const fetchTrendingProducts = async () => {
        try {
          const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${universities.value}&premiumServices=true`;
          const response = await axios.get(TRENDING_PRODUCTS_API_KEY);
          
          if (response.data) {
            localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
          }
        } catch (error) {
          if (error.response && error.response.status === 404) {
            localStorage.removeItem('trendingproducts');
          } else {
            console.error('Error fetching trending products:', error);
          }
        }
      };
  
      fetchTrendingProducts();
    }, [universities.value]);
  
    
  
  
    return (
      <div>
        <section className='container product-listings max-lg:hidden'>
            <Trendingproductscards />
        </section>
        <section className='product-listings flex-col justify-start items-center hidden max-lg:block'>
          <div className='w-[100%] justify-center max-lg:flex-col'>
            <Mobiletrendingproductscards />
          </div>
        </section>
      </div>
    );
  };
export const Latestproducts = () => {
    const navigate = useNavigate();
  
    let universities = JSON.parse(localStorage.getItem("universities"));
  
    if (!universities) {
      universities = {
        label: "University of Benin, Benin-city",
        value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(universities));
    }
  
    useEffect(() => {
      const fetchLatestProducts = async () => {
        try {
          const LATEST_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getlatestproducts?university=${universities.value}`;
          const response = await axios.get(LATEST_PRODUCTS_API_KEY);
          
          if (response.data) {
            localStorage.setItem('latestproductscard', JSON.stringify(response.data));
          }
        } catch (error) {
          if (error.response && error.response.status === 404) {
            localStorage.removeItem('latestproductscard');
          } else {
            console.error('Error fetching latest products:', error);
          }
        }
      };
  
      fetchLatestProducts();
    }, [universities.value]);
  
    
  
  
    return (
      <div>
        <section className='container product-listings max-lg:hidden'>
            <Latestproductscards />
        </section>
        <section className='product-listings flex-col justify-start items-center hidden max-lg:block'>
          <div className='w-[100%] justify-center max-lg:flex-col'>
            <Mobilelatestproductscards />
          </div>
        </section>
      </div>
    );
  };

export const Sellerproducts = () => {
    const navigate = useNavigate();
  
    let universities = JSON.parse(localStorage.getItem("universities"));
  
    if (!universities) {
      universities = {
        label: "University of Benin, Benin-city",
        value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(universities));
    }
  
    useEffect(() => {
      const fetchTrendingProducts = async () => {
        try {
          const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${universities.value}&premiumServices=true`;
          const response = await axios.get(TRENDING_PRODUCTS_API_KEY);
          
          if (response.data) {
            localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
          }
        } catch (error) {
          if (error.response && error.response.status === 404) {
            localStorage.removeItem('trendingproducts');
          } else {
            console.error('Error fetching trending products:', error);
          }
        }
      };
  
      fetchTrendingProducts();
    }, [universities.value]);
  
    
  
  
    return (
      <div>
        <section className='product-listings max-lg:hidden'>
            <Sellerproductcard />
        </section>
        <section className='product-listings flex-col justify-start items-center hidden max-lg:flex'>
          <div className='w-[100%] justify-center max-lg:flex-col'>
            <Mobiletrendingproductscards />
          </div>
        </section>
      </div>
    );
  };

  
export const Otherproducts = () => {
    const navigate = useNavigate();
  
    let universities = JSON.parse(localStorage.getItem("universities"));
  
    if (!universities) {
      universities = {
        label: "University of Benin, Benin-city",
        value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(universities));
    }
  
    useEffect(() => {
      const fetchTrendingProducts = async () => {
        try {
          const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${universities.value}&premiumServices=true`;
          const response = await axios.get(TRENDING_PRODUCTS_API_KEY);
          
          if (response.data) {
            localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
          }
        } catch (error) {
          if (error.response && error.response.status === 404) {
            localStorage.removeItem('trendingproducts');
          } else {
            console.error('Error fetching trending products:', error);
          }
        }
      };
  
      fetchTrendingProducts();
    }, [universities.value]);
  
    
  
  
    return (
      <div>
        <section className='product-listings max-lg:hidden'>
            <Otherproductcard />
        </section>
        <section className='product-listings flex-col justify-start items-center hidden max-lg:flex'>
          <div className='w-[100%] justify-center max-lg:flex-col'>
            <Mobiletrendingproductscards />
          </div>
        </section>
      </div>
    );
  };
  
