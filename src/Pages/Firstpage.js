import React, { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Firstheader } from '../Components/Subheaders';
import {universities} from '../Constants/Universities';
import { Tokenerrormodal } from '../Modals/Forms';
import Select from 'react-select';
import Creatable from 'react-select/creatable';
import {BsSearch} from 'react-icons/bs';
import axios from 'axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Home from './Home';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import {Helmet} from "react-helmet";
import { IoIosAdd } from "react-icons/io";

const Firstpage = () => {

  const navigate=useNavigate();
  const dispatch = useDispatch();
  const getSearchInputs = useSelector((state) => state.searchInputs.searchInputs);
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
const [searchInputs, setSearchInputs] = useState(false);
const [selectedOption, setSelectedOption] = useState(null);
const [randomModelImage, setRandomModelImage] = useState('');
const [formValid, setFormValid] = useState(false);
const [signin, setSignin] = useState(false);
// Move the declaration of 'university' above its usage
const accessedToken = JSON.parse(localStorage.getItem('userData'));
const GET_WISHLIST_API_KEY= "https://campusbuy.onrender.com/getwishlist";  
const GET_NOTIFICATIONS_API_KEY= "https://campusbuy.onrender.com/getnotification";
const GET_MESSAGES_API_KEY= "https://campusbuy.onrender.com/getconversations";
const GET_CALLBACK_API_KEY= "https://campusbuy.onrender.com/getcallback";
const GET_YOURPRODUCTS_API_KEY= "https://campusbuy.onrender.com/getyourproduct";

  const openSignin = ()=>{
    setSignin(true)
  }
  const closeSignin = ()=>{
    setSignin(false)
  }
  const openLoading = ()=>{
    setLoading(true)
  }
  const closeLoading = ()=>{
    setLoading(false)
  }

let university = JSON.parse(localStorage.getItem("universities"));

  if (!university) {
      university = {
          label: "University of Benin, Benin-city",
          value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(university));
  }
  

const axiosInstance = axios.create({
  baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
  headers: {
    'Content-Type': 'application/json',
    // Other default headers can be added here
  },
});

// Function to set JWT token in the headers
const setAuthToken = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common['Authorization'];
  }
};

// Use this function to set the token when the user logs in or the token is available
if (accessedToken && accessedToken.accessToken){
  setAuthToken(accessedToken.accessToken);
}  
// Now, you can use axiosInstance for your requests with the token included in the headers


useEffect(()=>{
  const getApis = async () => {
    try{
      if (accessedToken && accessedToken.accessToken){
        const wishlist =  await axiosInstance.get(GET_WISHLIST_API_KEY);
        localStorage.setItem('wishlistcard', JSON.stringify(wishlist.data));
        console.log(wishlist.data)
      }}catch(error){
      console.error('Error getting APIs:', error);
}
  };
getApis();
},[])
useEffect(()=>{
  const getApis = async () => {
    try{
      if (accessedToken && accessedToken.accessToken){
        const notifications = await axiosInstance.get(GET_NOTIFICATIONS_API_KEY);
       localStorage.setItem('notificationscard', JSON.stringify(notifications.data));
        console.log(notifications.data)
      }}catch(error){
      console.error('Error getting APIs:', error);
    }
  };
getApis();
},[])
useEffect(()=>{
  const getApis = async () => {
    try{
      if (accessedToken && accessedToken.accessToken){
        const conversations = await axiosInstance.get(GET_MESSAGES_API_KEY);
        localStorage.setItem('conversationscard', JSON.stringify(conversations.data));
        console.log(conversations.data)
      }}catch(error){
      console.error('Error getting APIs:', error);
    }
  };
getApis();
},[])
useEffect(()=>{
  const getApis = async () => {
    try{
      if (accessedToken && accessedToken.accessToken){
        const callback = await axiosInstance.get(GET_CALLBACK_API_KEY);
        localStorage.setItem('callbackcard', JSON.stringify(callback.data));
        console.log(callback.data)
      }}catch(error){
      console.error('Error getting APIs:', error);

    }
  };
getApis();
},[])
useEffect(()=>{
  const getApis = async () => {
    try{
      if (accessedToken && accessedToken.accessToken){
        const yourproducts = await axiosInstance.get(GET_YOURPRODUCTS_API_KEY);
        localStorage.setItem('yourproductscard', JSON.stringify(yourproducts.data));
        console.log(yourproducts.data)
      }}catch(error){
      console.error('Error getting APIs:', error);
    }
  };
getApis();
},[])

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    setRandomImage(backgroundImages[randomIndex]);
  
    const modelIndex = Math.floor(Math.random() * modelImages.length);
    setRandomModelImage(modelImages[modelIndex]);
  }, []);

  // const handleSearchChange = (e) => {
  //   setSearchValue(e.target.value);
  //   setSearchInputs(true);
  // };
  const [filteredInputs, setFilteredInputs] = useState([]);

  const handleSearchChange = (selected) => {
    if (selected) {
      setSearchValue(selected.label);
    } else {
      setSearchValue('');
    }
    setSelectedOption(selected);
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
  
  const handleSearchInputs = (input) => {
    setSearchValue(input);
    setSearchInputs(false);
  };
  

  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });
  const moveForward = async (e) => {
    e.preventDefault();
    const SEARCH_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${university.value}&search=${searchValue}`;
    console.log(searchValue)
    // try {
    //   if(!searchValue){
    //     navigate("#")
    //   }else{
    //     openLoading()
    //     const response = await axios.get(SEARCH_API_KEY);
    //     if(response.data){
    //       closeLoading()
    //     }
    //     await sendSearchKeyword(searchValue);
    //     console.log(SEARCH_API_KEY)
    //     console.log(response.data);
    //     await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
    //     navigate(`/search/${university.value}/${searchValue}`)
    //   };
      
    // } catch (error) {
    //   closeLoading()
    //   console.error('Error moving forward:', error);
    //   alert("No product found!")
    // }
  };

  const postProduct =async ()=> {
    if(accessedToken){
      navigate('/createproductpage')
    }else{
      await openSignin();
      setTimeout(() => {
      navigate('/signin')
      closeSignin();
      }, 3000);
    }

  }

  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
    setFormValid(!!selectedOption);
  };
  

  const Universities = ()=>{
    localStorage.setItem('universities', JSON.stringify(selectedOption));
    console.log(selectedOption.value)
  }

  const mainBG = {
    backgroundImage: `url('${randomImage}')`,
    backgroundSize: 'cover', // or 'contain' based on your preference
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height:'100%'
  };
  



   const Signout= async() => {
    try{
     await localStorage.removeItem('userData');
     await localStorage.removeItem('wishlistcard');
     await localStorage.removeItem('notificationscard');
     await localStorage.removeItem('yourproductscard');
     await localStorage.removeItem('callbackcard');
     await localStorage.removeItem('usercard');
     
      navigate('/');
}catch (error){
      console.error('Error signing out Account:', error);
    }
    
  }

  const loginOrOut = () =>{
    if(accessedToken){
      Signout();
  }else{
    navigate('/signin')
  }
}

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

<div style={mainBG}>
  <Header className='mb-[2rem]'/>

      <div className='flex  justify-between items-center  p-4 max-lg:hidden'>
      <div className='w-[15%]  max-lg:w-[20%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
      
      </div>
      <div className='flex justify-between items-center mt-4 max-lg:hidden'>
      <div className='w-[40%]'>
      <div className='mx-4 mt-[-2rem] flex flex-col gap-4 '>
          <span style={{fontFamily:"Roobert"}} className='text-[48px] text-bold text-white'>
            Campus<span className='text-[#FEBD69]'> E-commerce</span> Platform.
          </span>
          <p className='text-xl text-white'>
            the most reliable platform for university, polytechnic, monotechnic, and all tertiary institutions campus trading
          </p>
        </div>
        
{/* <div className=' text-bold m-4 w-full'>
        <form onSubmit={moveForward} className='flex items-center justify-center w-full' >
          <input
            type='text'
            className='  sell-something-button w-full px-[1rem] py-[0.6rem]  '
            placeholder='Search for Product here...'
            aria-label='Search for Product here...'
            aria-describedby='basic-addon2'
            value={searchValue}
            onChange={handleSearchChange}
          />
          <button type="submit" className=' px-[1rem] py-[0.7rem] sell-something-button bg-black' id='basic-addon2' disabled={!searchValue}>
            <BsSearch className='header-react-icons-add' />
          </button>
        </form>
        <ul>
                  {searchInputs.map((input, index) => (
                    <li onClick={()=>{handleSearchInputs(input)}} key={index}>{input}</li>
                  ))}
                </ul></div> */}
                <div className='text-bold m-4 w-full'>
            <form onSubmit={moveForward} className='flex items-center justify-center w-full'>
              <Creatable
                className='w-full'
                value={selectedOption}
                onChange={handleSearchChange}
                options={filteredInputs}
                placeholder="Search for Product here..."
                isClearable
              />
              <button type="submit" className='px-[1rem] py-[0.7rem] sell-something-button bg-black' id='basic-addon2' disabled={!searchValue}>
                <BsSearch className='header-react-icons-add' />
              </button>
            </form>
          </div>

<button onClick={postProduct} className='flex w-full mx-4 py-2 rounded-sm items-center justify-center sell-something-button text-bold text-[#FEBD69]'><span>Sell Something</span><IoIosAdd className='header-react-icons-add'/> </button>
      </div>
      <div className='w-[40%] '><img src={randomModelImage} alt='random model' /></div>
    </div>

         

      <div className='hidden max-lg:block pb-[25rem]'>

        
      <div className='flex  justify-between items-center  p-3'>
      <div className='w-[30%]   all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
      <div className='flex flex-col gap-1 '>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={50} alt='logo'/></NavLink>
       <p><strong className='text-[#4d56d1]'>Campusify</strong></p>
        </div>
        <div>
          <Firstheader />
        </div>
        <div><a onClick={loginOrOut} className='text-white text-bold'>{accessedToken ? 'Sign Out' : 'Sign Up/Sign In'}</a></div>
      </div>
      
      <div className='flex flex-col justify-center gap-4 items-center  p-2 my-[2rem]'>
      <div className='mt-[4rem]'  style={{zIndex:"2000"}}>
      <div className='w-[100%] '><div className="search-container flex w-[100%]">
      <Select className='w-[100%]  rounded-md border-2 border-black'
        value={selectedOption}
        onChange={handleChange}
        options={universities.map((university) => ({
          value: university.title,
          label: university.title,
        }))}
        placeholder="Search for your school..."
        isClearable
      />
<NavLink to={formValid ? '/' : '#'}>
  <button
    className="search-button p-2 bg-[#FFD700] border-2 rounded-md border-black"
    onClick={Universities}
    disabled={!formValid}
  >
    Search
  </button>
</NavLink></div></div>
<div className='  mt-[3rem] flex flex-col gap-4 '><span style={{fontFamily:"merriweather"}} className='text-[28px] text-bold text-white'> please select your university, polytechnic, or college of education and enter campusify..</span>
<p className='text-lg text-white'>the most reliable platform for university, polytechnic, monotechnic and all tertiary institutions campus trading</p></div>

      </div>
<div style={{position:"fixed", top: "40%", left: "60%", zIndex:"1000"}} className='w-[50%]  my-[4rem]'><img src={randomModelImage}/></div>

      </div>
      </div>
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

