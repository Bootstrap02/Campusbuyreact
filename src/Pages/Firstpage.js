import React, { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Tokenerrormodal } from '../Modals/Forms';
import Select from 'react-select';
import { Buttonloader } from '../Modals/Loaders';
import {BsSearch} from 'react-icons/bs';
import axios from 'axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Home from './Home';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import {Helmet} from "react-helmet";
import { IoIosAdd } from "react-icons/io";
import Nav from '../Modals/General/Nav';

const Firstpage = () => {
const navigate = useNavigate();
  const dispatch = useDispatch();
  const getSearchInputs = JSON.parse(localStorage.getItem("searchinputs"));
  const backgroundImages = [
    'https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png',
    'https://res.cloudinary.com/dneejvhch/image/upload/v1708949347/Campusbuy/Rectangle_308_zipoy3.png',
    'https://res.cloudinary.com/dneejvhch/image/upload/v1708947285/Campusbuy/Rectangle_283_ivm0gu.png',
    'https://res.cloudinary.com/dneejvhch/image/upload/v1708968076/Campusbuy/Group_220_zh2plc.png',
  ];

  const [randomImage, setRandomImage] = useState('');
  const modelImages = [
    'https://res.cloudinary.com/dneejvhch/image/upload/v1708947799/Campusbuy/Rectangle_309-removebg-preview_k64ihn.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_316-removebg-preview_ryecai.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_310-removebg-preview_gd5maj.png',
    'https://res.cloudinary.com/dneejvhch/image/upload/v1708947630/Campusbuy/Rectangle_311-removebg-preview_cvsott.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425273/Default/Rectangle_303-removebg-preview_rph0lk.png',
  ];

  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const [randomModelImage, setRandomModelImage] = useState('');
  const [signin, setSignin] = useState(false);
  const [nav, setNav] = useState(false);
  let university = JSON.parse(localStorage.getItem("universities"));

  if (!university) {
    university = {
      label: "University of Benin, Benin-city",
      value: "University of Benin, Benin-city"
    };
    localStorage.setItem("universities", JSON.stringify(university));
  }
    const openNav = ()=>{
      setNav(true)
    }
    const closeNav = ()=>{
      setNav(false)
    }
  const openLoading = ()=>{
    setLoading(true);
  }
  const closeLoading = ()=>{
    setLoading(false);
  }


  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy.onrender.com',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const setAuthToken = (token) => {
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axiosInstance.defaults.headers.common['Authorization'];
    }
  };

  const accessedToken = JSON.parse(localStorage.getItem('userData'));
  if (accessedToken && accessedToken.accessToken) {
    setAuthToken(accessedToken.accessToken);
  }

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const wishlist = await axiosInstance.get("https://campusbuy.onrender.com/getwishlist");
          localStorage.setItem('wishlistcard', JSON.stringify(wishlist.data));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const notifications = await axiosInstance.get("https://campusbuy.onrender.com/getnotification");
          localStorage.setItem('notificationscard', JSON.stringify(notifications.data));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const conversations = await axiosInstance.get("https://campusbuy.onrender.com/getconversations");
          localStorage.setItem('conversationscard', JSON.stringify(conversations.data));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const callback = await axiosInstance.get("https://campusbuy.onrender.com/getcallback");
          localStorage.setItem('callbackcard', JSON.stringify(callback.data));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const yourproducts = await axiosInstance.get("https://campusbuy.onrender.com/getyourproduct");
          localStorage.setItem('yourproductscard', JSON.stringify(yourproducts.data));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

 
 

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    setRandomImage(backgroundImages[randomIndex]);
    const modelIndex = Math.floor(Math.random() * modelImages.length);
    setRandomModelImage(modelImages[modelIndex]);
  }, []);

  const [filteredInputs, setFilteredInputs] = useState([]);

  const handleSearchChange = (newValue, actionMeta) => {
    if (actionMeta.action === 'input-change') {
      setSearchValue(newValue);
    } else if (actionMeta.action === 'select-option') {
      setSearchValue(newValue.label);
      setSelectedOption(newValue);
    }
  };
    const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });
  const moveForward = async (e) => {
    if (e) {
      e.preventDefault(); // Prevents the default form submission
    }
    const SEARCH_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${university.value}&search=${searchValue}`;
    console.log(searchValue)
    try {
      if(!searchValue){
        navigate("#")
      }else{
        openLoading()
        const response = await axios.get(SEARCH_API_KEY);
        setSearchValue('');
        setSelectedOption(null);
        if(response.data){
          closeLoading()
        }
        await sendSearchKeyword(searchValue);
        console.log(SEARCH_API_KEY)
        console.log(response.data);
        await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
        navigate(`/search/${university.value}/${searchValue}`)
      };
      
    } catch (error) {
      closeLoading()
      console.error('Error moving forward:', error);
      alert("No product found!")
    }
  };


  useEffect(() => {
    if (searchValue) {
      const filtered = getSearchInputs.filter(input =>
        input.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredInputs(filtered.map(input => ({ value: input, label: input })));
    } else {
      setFilteredInputs([]);
    }
  }, [searchValue, getSearchInputs]);

  const postProduct = async () => {
    if (accessedToken) {
      navigate('/createproductpage');
    } else {
      await openSignin();
      setTimeout(() => {
        navigate('/signin');
        closeSignin();
      }, 3000);
    }
  }
  const mainBG = {
    backgroundImage: `url('${randomImage}')`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height: '100%'
  };
  const mobileBG = {
    backgroundImage: `url('${randomImage}')`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '40%',
    height: '40%'
  };
  const openSignin = () => {
    setSignin(true);
  };

  const closeSignin = () => {
    setSignin(false);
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

  return (
    <div className='bg-[#222121]' >
      <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/" />
  <meta property="og:title" content="Campusify: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
  {/* Add other Open Graph meta tags like og:site_name */}
    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>

<div style={mainBG} className=''>
  <Header className='mb-[2rem] ' openNav={openNav}/>

      <div className='flex  justify-between items-center  p-4 '>
      <div className='w-[15%]  max-lg:w-[20%] mobile-all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
      </div>
      <div style={{zIndex: '3000'}} className='flex justify-between items-start mt-4 max-lg:items-center'>
      <div className='w-[40%] max-lg:w-[70%] mt-[2rem] max-lg:mt-[1rem]'>
      <div className='mx-4 mt-[-2rem] flex flex-col gap-4 max-lg:gap-1 max-lg:mt-[10px] '>
          <span style={{fontFamily:"Roobert"}} className='text-[48px] max-lg:text-[16px] text-bold text-white'>
            Campus<span className='text-[#FEBD69]'> E-commerce</span> Platform.
          </span>
          <p className='text-xl max-lg:text-sm text-white'>
            the most reliable platform for university, polytechnic, monotechnic, and all tertiary institutions campus trading
          </p>
        </div>
        <div>
        <div className='text-bold m-4 w-full'>
  <div className='flex items-center justify-center w-full search-bar'>
    <form onSubmit={moveForward} className='flex items-center w-[85%] max-lg:text-[12px]'>
      <Select
        className='search-input'
        value={selectedOption}
        options={filteredInputs}
        onInputChange={handleSearchChange}
        onChange={handleSearchChange}
        placeholder="Search for Products or Services"
        isClearable
        openMenuOnClick={false}
        openMenuOnFocus={false}
      />
    </form>
    <button style={{zIndex:"2000"}} onClick={moveForward} type="submit" className='w-[15%] text-center px-[1rem] py-[0.6rem] sell-something-button bg-black' id='basic-addon2' disabled={!searchValue}>
    {loading ? (<div><Buttonloader /></div>) : (<BsSearch className='header-react-icons-add' />)}
    </button>
  </div>
</div>
  </div>
<button onClick={postProduct} className='flex w-full mx-4 py-2 rounded-sm items-center justify-center sell-something-button text-bold text-[#FEBD69]'><span>Sell Something</span><IoIosAdd className='header-react-icons-add'/> </button>
      </div>
      <div className='w-[40%] max-lg:w-[30%] '><img src={randomModelImage} alt='random model' /></div>
    </div>
      </div>
      <div style={mobileBG} className='hidden max-lg:block'>

      </div>
    
      <div>
        <Home/>
      </div>
      <div >{signin && <div className='  border p-4'><Tokenerrormodal/></div>}</div>
      <div> <Footer/></div>
          </div>
    
  );
};

export default Firstpage;

