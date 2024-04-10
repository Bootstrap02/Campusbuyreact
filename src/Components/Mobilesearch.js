import React, {useEffect} from 'react';
import { NavLink, Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import {Searchmobilecategories} from './Mobilecategories.js';
import { TbCurrencyNaira } from 'react-icons/tb';
import {Mobileproductcard} from './Productcards.js';
import { RiArrowUpDownLine } from "react-icons/ri";
import { useSelector } from 'react-redux';




const Mobilesearch = ()=> {
  const {university, title} = useParams()
  const navigate =  useNavigate();
  const universities = JSON.parse(localStorage.getItem('universities'));
  const searchKeyword = useSelector(state => state.searchKeyword.searchKeyword);

  const backgroundImageStyle = {
    backgroundImage: `url('https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "8rem",
    color: "white",
  };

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
        <div className='w-[100%] mt-[8.5rem] mb-[2.5rem]'>

<div
          className="flex justify-center items-center m-8  max-lg:m-2 max-lg:text-2xl rounded-sm text-4xl font-bold"
          style={backgroundImageStyle}
        >
          <h1>Search for Products</h1>
        </div>

            <div className='bg-[#f5f5f5] shadow-sm my-4'>
          <div className='bg-black text-white text-xl p-2 m-1 text-center'><h2>Check out Products in other Categories</h2></div>
          <div className='container '><Searchmobilecategories/></div>
        </div>
        <div>
          <div className='text-[1rem] text-bold text-center pb-2 mb-2' style={{borderBottom:'solid gray 1px'}}><h1><strong>{searchKeyword} in {universities.value}</strong></h1></div>
         <div className='mb-3 container'>
         <div className='flex shadow-lg items-start justify-between px-3'>
         

<div className='w-[30%]'><div class=" dropdown">
  <button className="btn btn-secondary shadow-[#3b4149] bg-[#131921] rounded-lg dropdown-toggle p-1" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
  <div className='flex gap-2 justify-center items-center'><span  className='text-white rounded-sm border p-3 bg-[#232f3e] m-1 text-sm'>  Recommended</span> <RiArrowUpDownLine className='mobile-header-react-icons'/></div>
  </button>
  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li onClick={()=>Filterproducts(NEWEST_API_KEY)} className="dropdown-item " >Newest</li>
    <li onClick={()=>Filterproducts(OLDEST_API_KEY)} className="dropdown-item " >Oldest</li>
    <li onClick={()=>Filterproducts(MOST_EXPENSIVE_API_KEY)} className="dropdown-item " >Most Expensive</li>
    <li onClick={()=>Filterproducts(CHEAPEST_API_KEY)} className="dropdown-item " >Cheapest</li>
  </ul>
</div>
</div>


<div className='w-[30%]'><div class=" dropdown">
  <button className="btn btn-secondary shadow-[#3b4149] bg-[#131921] rounded-lg dropdown-toggle p-1" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
  <div className='flex gap-2 justify-center items-center'><span  className='text-white rounded-sm border p-3 bg-[#232f3e] m-1 text-sm'>  Condition</span></div>
  </button>
  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li onClick={()=>Filterproducts(NEW_API_KEY)}><Link className="dropdown-item " >New</Link></li>
    <li onClick={()=>Filterproducts(REFURBISHED_API_KEY)}><Link className="dropdown-item " >Refurbished</Link></li>
    <li onClick={()=>Filterproducts(USED_API_KEY)}><Link className="dropdown-item " >Used</Link></li>
  </ul>
</div>
</div>
          
          </div>
         </div>
         
        </div>
        <section className=' product-listings  flex-col justify-start items-center  hidden max-lg:flex'>
    <div className=' w-[100%]   justify-center   max-lg:flex-col'>
    <Mobileproductcard/>
    </div>
    </section>
        </div>
    )
}

export default Mobilesearch;