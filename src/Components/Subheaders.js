import React, { useEffect, useState } from 'react';
import {NavLink, Link, useNavigate} from 'react-router-dom';
import { RiAccountPinBoxFill } from "react-icons/ri";
import { IoMdNotifications } from "react-icons/io";
import { MdHome } from "react-icons/md";
import { MdAddIcCall } from "react-icons/md";
import { BsFillQuestionCircleFill } from "react-icons/bs";
import { TbWorld } from "react-icons/tb";
import {Postproduct} from './Postproduct'
import {BsSearch} from 'react-icons/bs';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { MdCancel } from "react-icons/md";
import { IoMdCloudDone } from "react-icons/io";

import { FaHeart } from "react-icons/fa";

export const Firstheader = ()=> {

   return(
    <>
     <header className='first-header  w-[100%] max-lg:hidden '>
   
    <div className='flex justify-center gap-3  '>
      <div className='mx-2 '>
        <NavLink to='/home'><span>Home</span></NavLink>
      </div>
      <div className='mx-2 '>
        <NavLink to='/about'><span>About us</span></NavLink>
      </div>
      <div className='mx-2 '>
        <NavLink to='/contact'><span>Contact</span></NavLink>
      </div>
      <div className='mx-2 '>
        <NavLink to='/faqs'><span>FAQs</span></NavLink>
      </div>
      <div className='mx-2 '>
        <NavLink to='/useguide'><span>Users guide</span></NavLink>
      </div>
    </div>
  
   </header> 
    </>
   )
}

export const Miniheader = ()=> {
   
  const dispatch =  useDispatch();
  const navigate= useNavigate();
  const [modals, setModals] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));

  
  let university = JSON.parse(localStorage.getItem("universities"));

  if (!university) {
      university = {
          label: "University of Benin, Benin-city",
          value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(university));
  }
  
  console.log(university);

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
  
const GET_WISHLIST_API_KEY= "https://campusbuy.onrender.com/getwishlist";  
const GET_NOTIFICATIONS_API_KEY= "https://campusbuy.onrender.com/getnotification";
const GET_MESSAGES_API_KEY= "https://campusbuy.onrender.com/getmessage";
const GET_CALLBACK_API_KEY= "https://campusbuy.onrender.com/getcallback";
const GET_YOURPRODUCTS_API_KEY= "https://campusbuy.onrender.com/getyourproduct";



  const openSuccessMessage = () => {
    setSuccessMessage('Product posted sent!');
  };

  const closeSuccessMessage = () => {
    setSuccessMessage(false);
  };

 

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

  const moveForward = async () => {
    const SEARCH_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${university.value}&search=${searchValue}`;
    try {
      if(!searchValue){
        navigate("#")
      }else{
        const response = await axios.get(SEARCH_API_KEY);
        await sendSearchKeyword(searchValue);
        console.log(SEARCH_API_KEY)
        console.log(response.data);
        await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
        navigate(`/search/${university.value}/${searchValue}`)
      };
      
    } catch (error) {
      console.error('Error moving forward:', error);
      alert("No product found!")
    }
  };

  const openModals = () => {
    setModals(true);
  };

  const closeModals = () => {
    setModals(false);
  };

  const postProduct = ()=> {
    if(accessedToken){
      openModals();
    }else{
      navigate('/signin')
    }

  }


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


const accountNavigate = async () => {
  try {
    if (accessedToken) {
      // Check if 'id' property exists in accessedToken before navigating
      if (accessedToken.id) {
        navigate(`/mainpage/${accessedToken.id}`);
      } else {
        console.error('Error navigating to Your Account: Invalid accessedToken');
      }
    } else {
      navigate('/signin');
    }
  } catch (error) {
    console.error('Error navigating to Your Account:', error);
  }
};


  const loggedinOrOut = async (API, store) => {
    try {
      if (accessedToken) {
        const response = await axiosInstance.get(API);
        console.log(response.data);
        await localStorage.setItem(store, JSON.stringify(response.data));
        navigate(`/mainpage/${accessedToken.id}`);
      } else {
        navigate('/signin');
      }
    } catch (error) {
      console.error('Error navigating to Your Account:', error);
    }
  };

  const sendWishlist = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendNotifications = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendAccount = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendMessages = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendYourproducts = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendCallbacks = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });

   
  return(
    <div className='container'>
    <header className=' w-[100%] mini-header-upper py-3 max-lg:hidden '>
<div className=''>
  <div className='row justify-between'>
    <div className='col-2'>
      <Link to="/home"><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></Link>
    </div>
    <div className='col-4'>
        <div className='input-group mb-3'>
          <input
            type='text'
            className='form-control py-2'
            placeholder='Search for Product here...'
            aria-label='Search for Product here...'
            aria-describedby='basic-addon2'
            value={searchValue}
            onChange={handleSearchChange}
          />
          <button  onClick={moveForward} className='input-group-text p-3' id='basic-addon2' disabled={!searchValue}>
            <BsSearch className='fs-6' />
          </button>
        </div>
</div>


<div className='col-6'>
          <div className='row '>

          <div className='col-3 dropdown'>
          <button
    className='btn btn-secondary dropdown-toggle p-1'
    type='button'
    id='dropdownMenuButton1'
    data-bs-toggle='dropdown'
    aria-expanded='false'
  >
    <div className='flex gap-2 justify-center items-center'>
      <RiAccountPinBoxFill className='header-react-icons' />
      <span className='text-white'> Account</span>
    </div>
  </button>
  <ul className='dropdown-menu' aria-labelledby='dropdownMenuButton1'>
          <li>
            <a
              className='dropdown-item'
              
              onClick={() => {
                accountNavigate();
                sendAccount('Account');
                console.log('Clicked Account');
              }}
              >
              Account
            </a>
          </li>
          <li>
            <a
              className='dropdown-item'
              
              onClick={() => { loggedinOrOut(GET_MESSAGES_API_KEY, "wishlistcard") 
                sendMessages('Messages')}}
            >
              Messages
            </a>
          </li>
          <li>
            <a
              className='dropdown-item'
              
              onClick={() => { loggedinOrOut(GET_YOURPRODUCTS_API_KEY, "yourproductscard") 
                sendYourproducts('Yourproducts')}}
            >
              Your Products
            </a>
          </li>
          <li>
            <a
              className='dropdown-item'
              
              onClick={() => {  loggedinOrOut(GET_CALLBACK_API_KEY, "callbackcard") 
                sendCallbacks('Callbacks')}}
            >
              Callbacks
            </a>
          </li>
          <li>
            <a onClick={loginOrOut} className='dropdown-item'>
             {accessedToken ? 'Sign Out' : 'Sign Up/Sign In'}
            </a>
          </li>
          

        </ul>
      </div>
      <div className='col-3'>
        <a
          
          className='bg-secondary p-1 flex gap-2 justify-center items-center mx-4'
          onClick={() => {  loggedinOrOut(GET_WISHLIST_API_KEY, "wishlistcard") 
            sendWishlist('Wishlist')}}
        >
          <FaHeart className='header-react-icons' />
          <span className=' text-white'> Wishlist</span>
        </a>
      </div>
      <div className='col-3'>
        <a
          
          className='bg-secondary p-1 flex gap-2 justify-center items-center'
           onClick={() =>{ loggedinOrOut(GET_NOTIFICATIONS_API_KEY, "notificationscard")
            sendNotifications('Notifications')
           }}
         
        >
          <IoMdNotifications className='header-react-icons' />
          <span className=' text-white'> Notification</span>
        </a>
      </div>
      <div className='col-3'>
        <a>
          <button className='p-2 sell-product-btn btn-warning text-black' onClick={postProduct}>Sell Something</button>
        </a>
      </div>
            
      
          </div>
        </div>
  </div>
</div>
</header>
<header className='mini-header-bottom py-3  mb-[6rem] max-lg:hidden'>
<div className=''>
<div className='row justify-content-center'>
  <div className='col-2'>
    <NavLink to='/home'><span  className=' text-white'>Home</span></NavLink>
  </div>
  <div className='col-2'>
    <NavLink to='/about'><span  className=' text-white'>About us</span></NavLink>
  </div>
  <div className='col-2'>
    <NavLink to='/contact'><span  className=' text-white'>Contact</span></NavLink>
  </div>
  <div className='col-2'>
    <NavLink to='/faqs'><span  className=' text-white'>FAQs</span></NavLink>
  </div>
</div>
</div>
</header> 

<div className='w-[100%]  flex justify-center'>
              {modals && <Postproduct closeModals={closeModals} openSuccessMessage={openSuccessMessage}/>}

              {successMessage && (
                        <div className=" max-lg:w-[300px] mt-3 sell-product-response">
                          <div className="bg-black rounded-lg flex flex-col justify-center items-center max-lg:p-2 max-lg:m-2 ">
                            <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] max-lg:p-4">
                              <button className="bg-white ml-auto" onClick={closeSuccessMessage}>
                              <MdCancel className="ml-auto w-[30px] h-[30px] bg-black text-white" />
                              </button>
                              <p className="text-white font-black text-center text-xl mb-2">{successMessage}</p>
                              <div><IoMdCloudDone className='sent-message-done' /></div>
                            </div>
                          </div>
                        </div>
                      )}

</div>
</div>
  )
}

export const Minifooter= ()=> {
  return(
    <>
    <footer className='py-4 max-lg:hidden'>
      <div className='container'>
        <div className='row'>
          <div className='col-12'>
            <p className='text-center mb-0 text-white'>
              &copy; {new Date().getFullYear()}; Powered by Campusbuy.Inc(" ")
            </p>
          </div>
        </div>
      </div>
    </footer>
    <footer className='mobile-footer w-[100%] hidden max-lg:block bg-[#232f3e] shadow-md shadow-[#3b4149]'>
    <div className="upper-mobile-links flex gap-2 m-2 p-2 justify-between items-center">
            <div><NavLink to='/home' className='flex  flex-col gap-1 justify-center items-center'><MdHome className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  Home</span></NavLink></div>           
            <div><NavLink to='/faqs' className='flex  flex-col gap-1 justify-center items-center'><BsFillQuestionCircleFill  className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  FAQs</span></NavLink></div>
            <div><NavLink to='/about' className='flex  flex-col gap-1 justify-center items-center'><TbWorld className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  About</span></NavLink></div>
            <div><NavLink to='/contact' className='flex  flex-col gap-1 justify-center items-center'><MdAddIcCall  className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  Contact</span></NavLink></div>
            <div><NavLink to='/useguide' className='flex  flex-col gap-1 justify-center items-center'><MdAddIcCall  className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>Users guide</span></NavLink></div>
            </div>
    </footer>
  </>
  )
}