import React, { useState, useEffect} from 'react';
import { useSelector, } from 'react-redux';
import axios from 'axios';
import { NavLink, Link, useNavigate, useParams } from 'react-router-dom';
import {Searchcategories} from '../Components/Mobilecategories.js';
import { Helmet } from 'react-helmet';
import { Productcard } from '../Components/Productcards.js';
import Mobilesearch from '../Components/Mobilesearch.js';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import { Secondheader } from '../Components/Subheaders.js';
import Footer from '../Components/Footer.js'; 


const Search = () => {
  const {university, title} = useParams()
  const navigate = useNavigate();
  const universities = JSON.parse(localStorage.getItem('universities'));
  const searchKeyword = useSelector(state => state.searchKeyword.searchKeyword);
console.log(university)
console.log(title)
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

  const [activeTip, setActiveTip] = useState(null);

  const closeTips = () => {
      setActiveTip(false);
  };
  
  const tipsArray = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
  const getRandomTip = () => tipsArray[Math.floor(Math.random() * tipsArray.length)];const selectTips = Math.floor(Math.random() * 3); 
  useEffect(() => {
      const displayRandomTip = () => {
        const randomTip = getRandomTip();
        setActiveTip(randomTip);
      };
  
      // Display a random tip 30 seconds after the page mounts
      const displayTipTimeout = setTimeout(() => {
        displayRandomTip();
      }, 30000);
  
      // Change the tip every 10 minutes
      const changeTipInterval = setInterval(() => {
        displayRandomTip();
      }, 600000);
  
      // Clear the interval when the component unmounts
      return () => {
        clearTimeout(displayTipTimeout);
        clearInterval(changeTipInterval);
      };
    }, []); // Empty dependency array ensures that this effect runs only once on mount
  
  let tipComponent = null;
  
    if (activeTip === 'Pricetips') {
      tipComponent = <Pricetips closeTips={closeTips} />;
    } else if (activeTip === 'Purchasetips') {
      tipComponent = <Purchasetips closeTips={closeTips} />;
    } else if (activeTip === 'Bulkgoodstips') {
      tipComponent = <Bulkgoodstips closeTips={closeTips} />;
    }
  
  



  // const {category} = props;
  return (
    <div className='w-[100%] bg-[#0C0908]'>
      <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/search" />
  <meta property="og:title" content="Search: Find any product on Campusify" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
  {/* Add other Open Graph meta tags like og:site_name */}
    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/search" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>
      <div className='w-[100%] flex flex-col gap-2 max-lg:hidden'>
      <div className='w-[15%]  max-lg:w-[20%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
<div className='mb-[7rem]'><Secondheader/></div>

      <div className ='flex justify-center gap-[2rem] items-center text-white m-4'>
        <div className=' p-2 flex justify-start items-center'>
        <div  className='p-2 m-2 rounded-lg '>Campusify</div>
        /
        <div className='p-2 m-2 rounded-lg '>{searchKeyword} {/* {category} */}</div>
      </div>
      <div className='text-2xl text-bold'><h1><strong>{searchKeyword} in {universities.value}</strong></h1></div>
    </div>
      <div className='flex gap-3 items-start'>
        <div className='flex flex-col gap-2 w-[40%]'>
        <div className='bg-[#f5f5f5] shadow-sm my-2'>
          <div className=' text-white text-xl p-1 text-center bg-black'><h2>Categories</h2></div>
          <div className='container'><Searchcategories/></div>
          <NavLink className='ml-[2rem]'><strong className='underline text-blue-500 text-center'>see more...</strong></NavLink>
        </div>
        {/* <div className='bg-[#f5f5f5] shadow-sm my-2'> 
          <div className='bg-black text-white text-2xl p-1 m-2 text-center gap-2 flex'><h2>Price </h2> <TbCurrencyNaira className='naira' /></div>
          <div className='flex gap-2 justify-between m-2  items-center'>
           <div className='border flex flex-col gap-1 p-2'>
           <label>Min</label>
          <input type='text' className=' border border-none '/>
           </div>
           -
           <div className='border flex flex-col gap-1 p-2'>
           <label>Max</label>
          <input type='text' className=' border border-none '/>
           </div>
          </div>
<div className='bg-[#4CBB17] py-2 px-3 rounded-md text-white flex justify-center'><button ><strong>Go</strong></button></div>  
      </div> */}

        {/* <div className='bg-[#f5f5f5] shadow-sm my-2'>
          <div className='bg-black text-white text-2xl p-1 m-2 text-center '><h2>Brand </h2></div>
          <div className='flex gap-2 flex-col'>
           <div className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- Apple</label>
           </div>
           <div className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- Samsung</label>
           </div>
           <div className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- Techno</label>
           </div>
           <div className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- Infinix</label>
           </div>
           <div className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- Nokia</label>
           </div>
           <div className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- XIAOMI</label>
           </div>
          
          </div>
        </div> */}

        <div className='bg-[#f5f5f5] shadow-sm my-2'>
          <div className='bg-black text-white text-xl p-1 text-center '><h2>Condition </h2></div>
          <div className='flex gap-2 flex-col'>
           <div onClick={()=>Filterproducts(NEW_API_KEY)} className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- New</label>
           </div>
           <div onClick={()=>Filterproducts(REFURBISHED_API_KEY)} className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- Refurbished</label>
           </div>
           <div onClick={()=>Filterproducts(USED_API_KEY)} className='border flex  gap-1 p-2'>
          <input type='radio' />
           <label>- Used</label>
           </div>
          </div>
        </div>
        </div>
        <div className= 'flex flex-col gap-1'>
        <div className='flex justify-center items-center'>
          <div className='flex px-1 py-3 shadow-lg items-center text-white'>
          <div>Sort by:</div>
          <button onClick={()=>Filterproducts(NEWEST_API_KEY)} className='bg-black text-white rounded-sm border-2 border-[#FFD700] p-2 m-2'>Newest</button>
          <button onClick={()=>Filterproducts(OLDEST_API_KEY)} className='bg-black text-white rounded-sm border-2 border-[#FFD700] p-2 m-2'>Oldest</button>
          <button onClick={()=>Filterproducts(CHEAPEST_API_KEY)} className='bg-black text-white rounded-sm border-2 border-[#FFD700] p-2 m-2'>Cheapest</button>
          <button onClick={()=>Filterproducts(MOST_EXPENSIVE_API_KEY)} className='bg-black text-white rounded-sm border-2 border-[#FFD700] p-2 m-2'>Most Expensive</button>
          </div>
        </div>
        <div className='flex-wrap flex justify-center'><Productcard/></div>
        </div>
      </div>
      <Footer/>
    </div>
    <div className='hidden max-lg:block'>
    <div style={{zIndex:"4000"}} className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
  <Mobilesearch />
</div>
    </div>

  )
}

export default Search