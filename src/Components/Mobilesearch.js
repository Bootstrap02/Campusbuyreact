import React, {useState, useEffect} from 'react';
import { NavLink, Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import {Searchmobilecategories} from './Mobilecategories.js';
import { IoChevronForwardOutline } from "react-icons/io5";
import { IoChevronBack } from "react-icons/io5";
import {Mobileproductcard} from './Productcards.js';
import { RiArrowUpDownLine } from "react-icons/ri";
import { useSelector } from 'react-redux';
import { Mobileheader } from './Subheaders.js';
import Footer from './Footer';




const Mobilesearch = ()=> {
  const {university, title} = useParams()
  const navigate =  useNavigate();
  const [activeButtonIndex, setActiveButtonIndex] = useState('1');
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState(false);
  const [noProducts, setNoProducts] = useState(false);
  const universities = JSON.parse(localStorage.getItem('universities'));
  const searchKeyword = useSelector(state => state.searchKeyword.searchKeyword);
  const searchedProducts = JSON.parse(localStorage.getItem('searchedproducts'));
  const [slicedProducts, setSlicedProducts] = useState(); // New state for sliced products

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

   useEffect(() => {
      setSlicedProducts(searchedProducts.slice(0, 15));
  }, []);
  
  const searchPage= async(e) => {
    e.preventDefault();
    const end = e.target.value * 15;
    const start = end - 15;
    await setActiveButtonIndex(null);
    await setPageNumber(e.target.value);
    if(start.length > searchedProducts.length) {
     await setNoProducts(true);
    await console.log(noProducts)
    }else{
      await setSlicedProducts(searchedProducts.slice(start, end));
    }
  }
  const handleSearch= async(index, num) => {
    const end = num * 15;
    const start = end - 15;
    await setActiveButtonIndex(index);
    await setPageNumber(num);
    if(start.length > searchedProducts.length) {
      await setNoProducts(true);
     await console.log(noProducts)
     }else{
       await setSlicedProducts(searchedProducts.slice(start, end));
     }
  }

  const NEW_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=${searchKeyword}&condition=new`;
  const REFURBISHED_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=${searchKeyword}&condition=refurbished`;
  const USED_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=${searchKeyword}&condition=used`;
  const NEWEST_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=${searchKeyword}&sort=createdAt`;
  const OLDEST_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=${searchKeyword}&sort=-createdAt`;
  const MOST_EXPENSIVE_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=${searchKeyword}&sort=price`;
  const CHEAPEST_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${universities.value}&search=${searchKeyword}&sort=-price`;
  const SEARCH_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${university}&search=${title}`;

  useEffect(() => {
    const Reload = async()=> {
      const response = await axios.get(SEARCH_API_KEY);
      console.log(response.data);
        await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
        navigate(`/search/${university}/${title}`)
    }
    Reload()
  }, [title]);


  const Filterproducts = async (Apikey) => {
      
    try {
        const response = await axios.get(Apikey);
        console.log(response.data);
        await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
        navigate(`/search/${universities.value}/${searchKeyword}`);
      
    } catch (error) {
      console.error('Error moving forward:', error);
      alert("No product found!");
    }
  };



    return(
        <div className='w-[100%] bg-[#222121] text-white'>
      <div className="w-[100%]"><Mobileheader/></div>

            <div className='container mt-[5rem]'>
          <div className='bg-black text-white text-xl p-2 m-1 text-center w-[100%]'><h2>Check out Products in other Search</h2></div>
          <div className='w-[100%] '><Searchmobilecategories/></div>
        </div>
        <div>
          <div className='text-[1rem] text-bold text-center pb-2 mb-2' style={{borderBottom:'solid gray 1px'}}><h1><strong>Available {searchKeyword} in {universities.value}</strong></h1></div>
         <div className='mb-3 container'>
         <div className='container flex shadow-lg items-start justify-between px-3'>
<div className=''>Sort By:</div>
<button onClick={()=>{Filterproducts(NEWEST_API_KEY)}} className='px-2 p-1 rounded-sm bg-[#FEBD69] text-[8px] text-black'>Newest</button>
<button onClick={()=>{Filterproducts(OLDEST_API_KEY)}} className='px-2 p-1 rounded-sm bg-[#FEBD69] text-[8px] text-black'>Oldest</button>
<button onClick={()=>{Filterproducts(CHEAPEST_API_KEY)}} className='px-2 p-1 rounded-sm bg-[#FEBD69] text-[8px] text-black'>Cheapest</button>
<button onClick={()=>{Filterproducts(MOST_EXPENSIVE_API_KEY)}} className='px-2 p-1 rounded-sm bg-[#FEBD69] text-[8px] text-black'>Most Expensive</button>          
          </div>
         </div>
         
        </div>
        <section className=' product-listings mb-[7rem]'>
    <div className=' w-[100%] flex flex-wrap justify-between'>
    <Mobileproductcard slicedProducts={slicedProducts}/>
    </div>
    <div className=' justify-end flex items-center gap-2 m-2'>
        <div className='flex justify-start items-center gap-2 text-[8px] '>
          <button><IoChevronBack className='Search-react-icons-arrow' /></button>
          <button
              onClick={() => handleSearch('1', 1)}
              style={activeButtonIndex === '1' ? active : inactive}
            >
              1
            </button>
          <button
              onClick={() => handleSearch('2', 2)}
              style={activeButtonIndex === '2' ? active : inactive}
            >
              2
            </button>
          <button
              onClick={() => handleSearch('3', 3)}
              style={activeButtonIndex === '3' ? active : inactive}
            >
              3
            </button>
          <button
              onClick={() => handleSearch('4', 4)}
              style={activeButtonIndex === '4' ? active : inactive}
            >
              4
            </button>
          <button
              onClick={() => handleSearch('5', 5)}
              style={activeButtonIndex === '5' ? active : inactive}
            >
              5
            </button>
          <button
              onClick={() => handleSearch('6', 6)}
              style={activeButtonIndex === '6' ? active : inactive}
            >
              6
            </button>
          <button
              onClick={() => handleSearch('7', 7)}
              style={activeButtonIndex === '7' ? active : inactive}
            >
              7
            </button>
          <button
              onClick={() => handleSearch('8', 8)}
              style={activeButtonIndex === '8' ? active : inactive}
            >
              8
            </button>
          <button
              onClick={() => handleSearch('9', 9)}
              style={activeButtonIndex === '9' ? active : inactive}
            >
              9
            </button>
          <button><IoChevronForwardOutline className='categories-react-icons-arrow' /></button>
        </div>
        <form onSubmit={searchPage} className='flex justify-center items-center gap-2 '>
          <p className='text-[8px] text-[#FEBD69]'>Go to page</p>
          <input className='p-2 rounded-md w-[25%] ' type='num' />
          <button className='bg-white p-1 rounded-md '>Go</button>
        </form>
        
      </div>
    </section>
    <Footer/>
        </div>
    )
}

export default Mobilesearch;