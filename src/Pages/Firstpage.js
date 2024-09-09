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
// import { Bigadlink1, Bigadlink2, Bigadlink3, Smalladlink2,Smalladlink1, Smalladlink3, Adlink1, Adlink2, Adlink3 } from '../Modals/Adslinks.js';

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
          localStorage.setItem('unreadnotification', JSON.stringify(true));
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
          localStorage.setItem('unreadmessage', JSON.stringify(true));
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
          localStorage.setItem('unreadcallback', JSON.stringify(true));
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
  
// Tips setup starts here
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
// Tips setup ends here

// Ads Links setup starts here
// const [activeAdslink1, setActiveAdslink1] = useState(null);

// const closeAdslink1 = () => {
//     setActiveAdslink1(false);
// };

// const adslink1Array = ['link1', 'link2', 'link3'];
// const getRandomAdlink1 = () => adslink1Array[Math.floor(Math.random() * adslink1Array.length)];const selectAdslink1 = Math.floor(Math.random() * 3); 
// useEffect(() => {
//     const displayRandomAdlink1 = () => {
//       const randomAdlink1 = getRandomAdlink1();
//       setActiveAdslink1(randomAdlink1);
//     };

//     // Display a random tip 10 seconds after the page mounts
//     const displayAdlink1Timeout = setTimeout(() => {
//       displayRandomAdlink1();
//     }, 10000);

//     // Change the tip every 90 seconds
//     const changeAdlink1Interval = setInterval(() => {
//       displayRandomAdlink1();
//     }, 600000);

//     // Clear the interval when the component unmounts
//     return () => {
//       clearTimeout(displayAdlink1Timeout);
//       clearInterval(changeAdlink1Interval);
//     };
//   }, []); // Empty dependency array ensures that this effect runs only once on mount

// let adlink1Component = null;

//   if (activeAdslink1 === 'link1') {
//     adlink1Component = <Adlink1 closeAdslink={closeAdslink1} />;
//   } else if (activeAdslink1 === 'link2') {
//     adlink1Component = <Adlink2 closeAdslink={closeAdslink1} />;
//   } else if (activeAdslink1 === 'link3') {
//     adlink1Component = <Adlink3 closeAdslink={closeAdslink1} />;
//   }
  

//   const [activeAdslinkbig, setActiveAdslinkbig] = useState(null);

// const closeAdslinkbig = () => {
//     setActiveAdslinkbig(false);
// };

// const adslinkbigArray = ['Hotproducts', 'Yourwebsite', 'Importchina'];
// const getRandomAdlinkbig = () => adslinkbigArray[Math.floor(Math.random() * adslinkbigArray.length)];const selectAdslinkbig = Math.floor(Math.random() * 3); 
// useEffect(() => {
//     const displayRandomAdlinkbig = () => {
//       const randomAdlinkbig = getRandomAdlinkbig();
//       setActiveAdslinkbig(randomAdlinkbig);
//     };

//     // Display a random tip 30 seconds after the page mounts
//     const displayAdlinkbigTimeout = setTimeout(() => {
//       displayRandomAdlinkbig();
//     }, 10000);

//     // Change the tip every 90 seconds
//     const changeAdlinkbigInterval = setInterval(() => {
//       displayRandomAdlinkbig();
//     }, 600000);

//     // Clear the interval when the component unmounts
//     return () => {
//       clearTimeout(displayAdlinkbigTimeout);
//       clearInterval(changeAdlinkbigInterval);
//     };
//   }, []); // Empty dependency array ensures that this effect runs only once on mount

// let adlinkbigComponent = null;

//   if (activeAdslinkbig === 'Hotproducts') {
//     adlinkbigComponent = <Bigadlink1 closeAdslink={closeAdslinkbig} className='w-full'/>;
//   } else if (activeAdslinkbig === 'Yourwebsite') {
//     adlinkbigComponent = <Bigadlink2 closeAdslink={closeAdslinkbig} className='w-full'/>;
//   } else if (activeAdslinkbig === 'Importchina') {
//     adlinkbigComponent = <Bigadlink3 closeAdslink={closeAdslinkbig} className='w-full' />;
//   }
 
//   const [activeAdslinksmall, setActiveAdslinksmall] = useState(null);

// const closeAdslinksmall = () => {
//     setActiveAdslinksmall(false);
// };

// const adslinksmallArray = ['Freeairtime', 'Scholarship', 'Playgames'];
// const getRandomAdlinksmall = () => adslinksmallArray[Math.floor(Math.random() * adslinksmallArray.length)];const selectAdslinksmall = Math.floor(Math.random() * 3); 
// useEffect(() => {
//     const displayRandomAdlinksmall = () => {
//       const randomAdlinksmall = getRandomAdlinksmall();
//       setActiveAdslinksmall(randomAdlinksmall);
//     };

//     // Display a random tip 30 seconds after the page mounts
//     const displayAdlinksmallTimeout = setTimeout(() => {
//       displayRandomAdlinksmall();
//     }, 30000);

//     // Change the tip every 90 seconds
//     const changeAdlinksmallInterval = setInterval(() => {
//       displayRandomAdlinksmall();
//     }, 600000);

//     // Clear the interval when the component unmounts
//     return () => {
//       clearTimeout(displayAdlinksmallTimeout);
//       clearInterval(changeAdlinksmallInterval);
//     };
//   }, []); // Empty dependency array ensures that this effect runs only once on mount

// let adlinksmallComponent = null;

//   if (activeAdslinksmall === 'Freeairtime') {
//     adlinksmallComponent = <Smalladlink1 closeAdslink={closeAdslinksmall} />;
//   } else if (activeAdslinksmall === 'Scholarship') {
//     adlinksmallComponent = <Smalladlink2 closeAdslink={closeAdslinksmall} />;
//   } else if (activeAdslinksmall === 'Playgames') {
//     adlinksmallComponent = <Smalladlink3 closeAdslink={closeAdslinksmall} />;
//   }

// Ads Links setup ends here


// Affiliate Links setup starts here
const [activeAffiliateslink1, setActiveAffiliateslink1] = useState(null);

const closeAffiliateslink1 = () => {
    setActiveAffiliateslink1(false);
};

const affiliateslink1Array = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomAffiliatelink1 = () => affiliateslink1Array[Math.floor(Math.random() * affiliateslink1Array.length)];const selectAffiliateslink1 = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomAffiliatelink1 = () => {
      const randomAffiliatelink1 = getRandomAffiliatelink1();
      setActiveAffiliateslink1(randomAffiliatelink1);
    };

    // Display a random tip 10 seconds after the page mounts
    const displayAffiliatelink1Timeout = setTimeout(() => {
      displayRandomAffiliatelink1();
    }, 10000);

    // Change the tip every 90 seconds
    const changeAffiliatelink1Interval = setInterval(() => {
      displayRandomAffiliatelink1();
    }, 90000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayAffiliatelink1Timeout);
      clearInterval(changeAffiliatelink1Interval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let affiliatelink1Component = null;

  if (activeAffiliateslink1 === 'Pricetips') {
    affiliatelink1Component = <Pricetips closeAffiliateslink={closeAffiliateslink1} />;
  } else if (activeAffiliateslink1 === 'Purchasetips') {
    affiliatelink1Component = <Purchasetips closeAffiliateslink={closeAffiliateslink1} />;
  } else if (activeAffiliateslink1 === 'Bulkgoodstips') {
    affiliatelink1Component = <Bulkgoodstips closeAffiliateslink={closeAffiliateslink1} />;
  }
  
  const [activeAffiliateslink2, setActiveAffiliateslink2] = useState(null);

const closeAffiliateslink2 = () => {
    setActiveAffiliateslink2(false);
};

const affiliateslink2Array = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomAffiliatelink2 = () => affiliateslink2Array[Math.floor(Math.random() * affiliateslink2Array.length)];const selectAffiliateslink2 = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomAffiliatelink2 = () => {
      const randomAffiliatelink2 = getRandomAffiliatelink2();
      setActiveAffiliateslink2(randomAffiliatelink2);
    };

    // Display a random tip 20 seconds after the page mounts
    const displayAffiliatelink2Timeout = setTimeout(() => {
      displayRandomAffiliatelink2();
    }, 10000);

    // Change the tip every 90 seconds
    const changeAffiliatelink2Interval = setInterval(() => {
      displayRandomAffiliatelink2();
    }, 90000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayAffiliatelink2Timeout);
      clearInterval(changeAffiliatelink2Interval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let affiliatelink2Component = null;

  if (activeAffiliateslink2 === 'Pricetips') {
    affiliatelink2Component = <Pricetips closeAffiliateslink={closeAffiliateslink2} />;
  } else if (activeAffiliateslink2 === 'Purchasetips') {
    affiliatelink2Component = <Purchasetips closeAffiliateslink={closeAffiliateslink2} />;
  } else if (activeAffiliateslink2 === 'Bulkgoodstips') {
    affiliatelink2Component = <Bulkgoodstips closeAffiliateslink={closeAffiliateslink2} />;
  }
  
  const [activeAffiliateslink3, setActiveAffiliateslink3] = useState(null);

const closeAffiliateslink3 = () => {
    setActiveAffiliateslink3(false);
};

const affiliateslink3Array = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomAffiliatelink3 = () => affiliateslink3Array[Math.floor(Math.random() * affiliateslink3Array.length)];const selectAffiliateslink3 = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomAffiliatelink3 = () => {
      const randomAffiliatelink3 = getRandomAffiliatelink3();
      setActiveAffiliateslink3(randomAffiliatelink3);
    };

    // Display a random tip 30 seconds after the page mounts
    const displayAffiliatelink3Timeout = setTimeout(() => {
      displayRandomAffiliatelink3();
    }, 30000);

    // Change the tip every 90 seconds
    const changeAffiliatelink3Interval = setInterval(() => {
      displayRandomAffiliatelink3();
    }, 90000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayAffiliatelink3Timeout);
      clearInterval(changeAffiliatelink3Interval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let affiliatelink3Component = null;

  if (activeAffiliateslink3 === 'Pricetips') {
    affiliatelink3Component = <Pricetips closeAffiliateslink={closeAffiliateslink3} />;
  } else if (activeAffiliateslink3 === 'Purchasetips') {
    affiliatelink3Component = <Purchasetips closeAffiliateslink={closeAffiliateslink3} />;
  } else if (activeAffiliateslink3 === 'Bulkgoodstips') {
    affiliatelink3Component = <Bulkgoodstips closeAffiliateslink={closeAffiliateslink3} />;
  }

// Affiliate Links setup ends here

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
{/* <div style={{zIndex:"5000"}} className='w-[70%] all-round-adslinks1 max-lg:hidden rounded-lg'>
  {adlink1Component}
</div> */}
{/* <div style={{zIndex:"5000"}} className='w-[70%] all-round-affiliateslinks1 max-lg:hidden rounded-lg'>
  {affiliatelink1Component}
</div>
        <div style={{zIndex:"5000"}} className='w-[70%] all-round-affiliateslinks2 max-lg:hidden rounded-lg'>
  {affiliatelink2Component}
</div>
        <div style={{zIndex:"5000"}} className='w-[70%] all-round-affiliateslinks3 max-lg:hidden rounded-lg'>
  {affiliatelink3Component}
</div> */}
{/* <div style={{zIndex:"8000"}} className='w-[70%] all-round-adslinksbig max-lg:hidden rounded-lg'>
   {adlinkbigComponent}
</div>
        <div style={{zIndex:"6000"}} className='w-[70%] all-round-adslinkssmall max-lg:hidden rounded-lg'>
  {adlinksmallComponent}
</div>
<div style={{zIndex:"8000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinksbig rounded-lg'>
   {adlinkbigComponent}
</div>
        <div style={{zIndex:"6000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinkssmall  rounded-lg'>
  {adlinksmallComponent}
</div>
<div style={{zIndex:"5000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinks1 rounded-lg'>
  {adlink1Component}
</div> */}
{/* <div style={{zIndex:"5000"}} className='w-[100%] hidden max-lg:block mobile-all-round-affiliateslinks1 rounded-lg'>
  {affiliatelink1Component}
</div>
        <div style={{zIndex:"5000"}} className='w-[100%] hidden max-lg:block mobile-all-round-affiliateslinks2 rounded-lg'>
  {affiliatelink2Component}
</div>
        <div style={{zIndex:"5000"}} className='w-[100%] hidden max-lg:block mobile-all-round-affiliateslinks3 rounded-lg'>
  {affiliatelink3Component}
</div> */}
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

