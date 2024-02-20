import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { RiAccountPinBoxFill } from "react-icons/ri";
import { IoMdNotifications } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { MdOutlineHelp } from "react-icons/md";
import { MdCancel } from "react-icons/md";
import { IoMdCloudDone } from "react-icons/io";
import {Postproduct} from './Postproduct';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom'; 
import Select from 'react-select';
import { universities } from "../Constants/Universities";
import { Tokenerrormodal } from '../Modals/Forms';



const Navbar = () => {
  const [scrollDirection, setScrollDirection] = useState("up");
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [modals, setModals] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const university = JSON.parse(localStorage.getItem('universities'));
  const [signin, setSignin] = useState(false);

 
  const openSignin = ()=>{
    setSignin(true)
  }
  const closeSignin = ()=>{
    setSignin(false)
  }

  useEffect(() => {
    if (!university && !university.value){
     localStorage.setItem("universities", JSON.stringify({label:"University of Benin, Benin-city", value:"University of Benin, Benin-city"}));
   console.log(university)
   const university = JSON.parse(localStorage.getItem('universities'));

    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);
  

  
  const [successMessage, setSuccessMessage] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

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
    setSuccessMessage('Product posted !');
  };

  const closeSuccessMessage = () => {
    setSuccessMessage(false);
  };

  const openModals = () => {
    setModals(true);
  };

  const closeModals = () => {
    setModals(false);
  };

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };


  const handleScroll = () => {
    const currentScrollPos = document.documentElement.scrollTop;

    if (currentScrollPos > prevScrollPos) {
      setScrollDirection("down");
    } else {
      setScrollDirection("up");
    }

    setPrevScrollPos(currentScrollPos);
  };
  
  
  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

  const moveForward = async (e) => {
    e.preventDefault();
  
    const SEARCH_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${university.value}&search=${searchValue}`;
    
    try {
      if (!searchValue) {
        navigate("#");
      } else {
        const response = await axios.get(SEARCH_API_KEY);
        await sendSearchKeyword(searchValue);
        console.log(SEARCH_API_KEY);
        console.log(response.data);
        await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
        navigate(`/search/${university.value}/${searchValue}`);
      }
    } catch (error) {
      console.error('Error moving forward:', error);
      alert("No product found!");
    }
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


// const loggedinOrOut = async (API, store) => {
//   try {
//     if (accessedToken) {
//       const response = await axiosInstance.get(API);
//       console.log(response.data);
//       await localStorage.setItem(store, JSON.stringify(response.data));
//       navigate(`/mainpage/${accessedToken.id}`);
//     } else {
//       navigate('/signin');
//     }
//   } catch (error) {
//     console.error('Error navigating to Your Account:', error);
//   }
// };
const loggedinOrOut = async (API, store) => {
  try {
    if (accessedToken) {
      const response = await axiosInstance.get(API);
      console.log(response.data);
      await localStorage.setItem(store, JSON.stringify(response.data));
      
      // Check if 'id' property exists in accessedToken before navigating
      if (accessedToken.id) {
        navigate(`/mainpage/${accessedToken.id}`);
      } else {
        console.error('Error navigating to Your Account: Invalid accessedToken');
      }
    } else {
      await openSignin();
      setTimeout(() => {
      navigate('/signin')
      closeSignin();
      }, 3000);
    }
  } catch (error) {
    console.error('Error navigating to Your Account:', error);
    if (error.response && error.response.status === 403) {
      await openSignin();
      setTimeout(() => {
      navigate('/signin')
      closeSignin();
      }, 3000);
    }
  }
};

  const [selectedOption, setSelectedOption] = useState(null);
  const changeSchool = (selectedOption) => {
    if(selectedOption){
  setSelectedOption(selectedOption);
    localStorage.setItem("universities", JSON.stringify(selectedOption));
    console.log(selectedOption?.value);
    console.log(university.value)
    }else{
      localStorage.setItem("universities", JSON.stringify({label:"University of Benin, Benin-city", value:"University of Benin, Benin-city"}));
    }
  };
  const sendWishlist = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendNotifications = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendAccount = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendMessages = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendYourproducts = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendCallbacks = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });

  const postProduct = async()=> {
    if(accessedToken){
      openModals();
      console.log("Clicked")
    }else{
      await openSignin();
      setTimeout(() => {
      navigate('/signin')
      closeSignin();
      }, 3000);    }

  }

  return (
    <div className=" w-[100%] ">
        <header className='upper-mobile-nav w-[100%] flex items-center justify-between shadow-md shadow-[#3b4149] bg-[#131921]'>
            <div className="mobile-logo  px-2 ">
            <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
            </div>
            <div className="upper-mobile-NavLinks flex gap-2 px-2">
           
           
           
           
            <div className= 'dropdown mt-[-0.38rem]'>
        <button
          className=' btn btn-secondary dropdown-toggle  dropdown-toggle-no-caret border-none'
          type='button'
          id='dropdownMenuButton1'
          data-bs-toggle='dropdown'
          aria-expanded='false'
        >
          <div className='flex  flex-col gap-1 justify-center items-center'>
            <RiAccountPinBoxFill className='mobile-header-react-icons' />
            <span className='text-white text-[8px]'> Account</span>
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
            
            <div><a  onClick={() => {  loggedinOrOut(GET_WISHLIST_API_KEY, "wishlistcard") 
            sendWishlist('Wishlist')}}
            className='flex  flex-col gap-1 justify-center items-center' ><FaHeart className='mobile-header-react-icons'/>  <span  className='text-white text-[8px]'>  Wishlist</span></a></div>
            <div><a  onClick={() =>{ loggedinOrOut(GET_NOTIFICATIONS_API_KEY, "wishlistcard")
            sendNotifications('Notifications')
           }} className='flex  flex-col gap-1 justify-center items-center' ><IoMdNotifications className='mobile-header-react-icons'/>  <span  className='text-white text-[8px]'>  Notification</span></a></div>
            <div><NavLink className='flex  flex-col gap-1 justify-center items-center'  to='/faqs'><MdOutlineHelp  className='mobile-header-react-icons'/>  <span  className='text-white text-[8px]'>  FAQs</span></NavLink></div>
            </div>
        </header>
       <header
        className={`middle-mobile-nav w-[100%] pt-4 pb-2 bg-[#232f3e] shadow-md shadow-[#3b4149] ${
          scrollDirection === "down" ? "scrolled-down" : "scrolled-up"
        }`}
      >

<div className="input-group my-2" style={{zIndex: "3000"}}>
<Select
  className='w-[100%] rounded-md border-2 border-black'
  value={selectedOption? selectedOption : university.value}
  onChange={changeSchool}
  options={universities.map((university) => ({
    value: university.title,
    label: university.title,
  }))}
  placeholder={selectedOption? selectedOption : university.value}
    isClearable
/>

</div>

        <form onSubmit={(e) => moveForward(e)} className="mobile-search-schools   flex items-center justify-between w-[70%]">
            <div className="w-[70%]">
            <input type="text" placeholder="Search for your product. eg. Laptops" onChange={handleSearchChange} value={searchValue} className="border-none rounded-sm w-full my-2 p-2"/>       
            </div>
           <div> <button  disabled={!searchValue} type="submit"
           className="mobile-submit-button p-2 bg-[#98FB98] border border-[#0B6623] rounded-md shadow-lg"><strong>Search</strong></button></div>
        </form>
        <NavLink  className='mobile-sell-product-button'><button onClick={postProduct} className='p-1 sell-product-btn btn-warning text-[11px] border border-black rounded-md  text-black'><strong>Sell Something</strong></button></NavLink>
      </header>
      <div className='  border p-4'>{signin && <Tokenerrormodal/>}</div>
      <div className='w-[90%]'>
              {modals && <Postproduct closeModals={closeModals} openSuccessMessage={openSuccessMessage}/>}

              {successMessage && (
                        <div className="  mt-3 sell-product-response">
                          <div className="bg-black rounded-lg flex flex-col justify-center items-center max-lg:p-2 max-lg:m-2 ">
                            <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] max-lg:p-4">
                              <button className="bg-white ml-auto" onClick={closeSuccessMessage}>
                              <MdCancel className="ml-auto w-[20px] h-[20px] bg-black text-white" />
                              </button>
                              <p className="text-white font-black text-center text-xl mb-2">{successMessage}</p>
                              <div><IoMdCloudDone className='sent-message-done' /></div>
                            </div>
                          </div>
                        </div>
                      )}
   </div>
   
    </div>
  );
};

export default Navbar;
