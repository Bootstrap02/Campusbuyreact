import React, { useEffect, useState } from 'react';
import axios from "axios";
import { useDispatch } from 'react-redux';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {BsSearch} from 'react-icons/bs';
import { MdLocalShipping } from "react-icons/md";
import { MdPayments } from "react-icons/md";
import { TbPremiumRights } from "react-icons/tb";
import { RiAccountPinBoxFill } from "react-icons/ri";
import { IoMdNotifications } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { MdCancel } from "react-icons/md";
import { IoMdCloudDone } from "react-icons/io";
import Select from 'react-select';
import Navbar from './Navbar';
import Loading from 'react-loading';
import { universities } from '../Constants/Universities';
import { Tokenerrormodal } from '../Modals/Forms';
import { Noticemodal } from './Productmodals';





const Header = () => {
  const [scrollDirection, setScrollDirection] = useState('up');
const [prevScrollPos, setPrevScrollPos] = useState(0);
const [signin, setSignin] = useState(false);
const [loading, setLoading] = useState(false);
const [searchValue, setSearchValue] = useState('');
const navigate = useNavigate();
const dispatch = useDispatch();
// Move the declaration of 'university' above its usage
const accessedToken = JSON.parse(localStorage.getItem('userData'));
const Messagenotice = JSON.parse(localStorage.getItem('messagenotice'));

 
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
  
  console.log(university);


  

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };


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
const GET_MESSAGES_API_KEY= "https://campusbuy.onrender.com/getconversations";
const GET_CALLBACK_API_KEY= "https://campusbuy.onrender.com/getcallback";
const GET_YOURPRODUCTS_API_KEY= "https://campusbuy.onrender.com/getyourproduct";
  
  


  const handleScroll = () => {
    const currentScrollPos = document.documentElement.scrollTop;

    if (currentScrollPos > prevScrollPos) {
      setScrollDirection('down');
    } else {
      setScrollDirection('up');
    }

    setPrevScrollPos(currentScrollPos);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);


  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });
  const moveForward = async (e) => {
    e.preventDefault();
    const SEARCH_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${university.value}&search=${searchValue}`;
    try {
      if(!searchValue){
        navigate("#")
      }else{
        openLoading()
        const response = await axios.get(SEARCH_API_KEY);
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

  
 
 

   const Signout= async() => {
    try{
     await localStorage.removeItem('userData');
     await localStorage.removeItem('wishlistcard');
     await localStorage.removeItem('notificationscard');
     await localStorage.removeItem('yourproductscard');
     await localStorage.removeItem('conversationscard');
     await localStorage.removeItem('newmessage');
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
    }else{
      alert('Connection error. Please refresh your network')
    }
  }
};

const myStoreFunction = async (API, store) => {
  try {
    if (accessedToken) {
      const response = await axiosInstance.get(API);
      console.log(response.data);
      await localStorage.setItem(store, JSON.stringify(response.data));
      
      // Check if 'id' property exists in accessedToken before navigating
      if (accessedToken.id) {
        navigate(`/mystore/${accessedToken.id}`);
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
    }{
      alert('Connection error. Please refresh your network')
    }
  }
};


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


 const [selectedOption, setSelectedOption] = useState(null);

useEffect(() => {
  if (selectedOption) {
    trendingProducts();
  }
}, [selectedOption]);

const trendingProducts = async () => {
  try {
    const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${selectedOption.value}&premiumServices=true`;

    const response = await axios.get(TRENDING_PRODUCTS_API_KEY);
    
    if (response.data) {
      localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
       window.location.reload(); // Reload the page after updating localStorage
    }
  } catch (error) {
    if (error.response && error.response.status === 404) {
      localStorage.removeItem('trendingproducts');
      console.log('Trending products not found. Local storage cleared.');
    } else {
      console.error('Error fetching trending products:', error);
    }
  }
};

const changeSchool = (selectedOption) => {
  if (selectedOption) {
    setSelectedOption(selectedOption);
    localStorage.setItem("universities", JSON.stringify(selectedOption));
  } else {
    localStorage.setItem("universities", JSON.stringify({label:"University of Benin, Benin-city", value:"University of Benin, Benin-city"}));
  }
};


  const sendWishlist = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendNotifications = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendAccount = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendMessages = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendYourproducts = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendCallbacks = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });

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
  
  return (
    <>
    <header className='w-[100%] header-top-strip py-3 max-lg:hidden'>
      <div className='container-xxl'>
        <div className='row'>
          <div className='col-3 text-center'>
            <NavLink to= "" className='bg-secondary p-1 flex gap-2 justify-center items-center mx-4'>
            <MdLocalShipping className='header-react-icons'/><span  className=' text-white'>  Logistics</span></NavLink>
            <p className='text-secondary mb-0'>Let's bring your order to your doorpost</p>
          </div>
          <div className='col-3 text-center'>
            <NavLink to='/' className='bg-secondary p-1 flex gap-2 justify-center items-center mx-4'>
            <MdPayments className='header-react-icons'/>  <span  className=' text-white'>  Excro Payment</span></NavLink>
            <p className='text-secondary mb-0'>Pay for your order with ease</p>
          </div>
          <div className='col-3 text-center'>
            <NavLink to='/' className='bg-secondary p-1 flex gap-2 justify-center items-center mx-4'>
            <TbPremiumRights className='header-react-icons' />  <span  className=' text-white'>  Premium Services</span></NavLink>
            <p className='text-secondary mb-0'>Show your Products to more Customers</p>
          </div>
          <div className='col-md-3 search-for-schools'>
          <div className="search-container flex w-[100%]">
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
      <p className='text-white text-center mb-0'>Search for new School</p>
          </div>
        </div>
      </div>
    </header>
    <header className={`header-upper w-[100%] pt-6 pb-3 max-lg:hidden ${scrollDirection === 'down' ? 'scrolled-down' : 'scrolled-up'}`}>
    <div className='container-xxl'>
      <div className='row justify-between'>
        <div className='col-2'>
          <Link to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></Link>
        </div>
        <div className='col-4'>
        <form onSubmit={moveForward} className='input-group mb-3'>
          <input
            type='text'
            className='form-control py-2'
            placeholder='Search for Product here...'
            aria-label='Search for Product here...'
            aria-describedby='basic-addon2'
            value={searchValue}
            onChange={handleSearchChange}
          />
          <button type="submit" className='input-group-text p-3' id='basic-addon2' disabled={!searchValue}>
            <BsSearch className='fs-6' />
          </button>
        </form>
</div>

        <div className='col-6'>
          <div className='row '>

          <div className='col-3 dropdown '>
          <button
    className='btn btn-secondary dropdown-toggle p-1 relative'
    type='button'
    id='dropdownMenuButton1'
    data-bs-toggle='dropdown'
    aria-expanded='false'
  >
    <div className='flex gap-2 justify-center items-center'>
      <RiAccountPinBoxFill className='header-react-icons' />
      <span className='text-white'> Account</span>
    </div>
    {Messagenotice ? <div style={{ position: 'absolute', top: '50%', right: '5%' }}>
      <Noticemodal/></div> : null}
  </button>
  <ul className='dropdown-menu' aria-labelledby='dropdownMenuButton1 relative'>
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
          <li className='relative'>
            <a
              className='dropdown-item'
              
              onClick={() => { loggedinOrOut(GET_MESSAGES_API_KEY, "conversationscard") 
                sendMessages('Messages')}}
            >
              Messages
            </a>
            {Messagenotice ? <div style={{ position: 'absolute', top: '25%', right: '5%' }}>
      <Noticemodal/></div> : null}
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
          
          <li>
            <a
              className='dropdown-item'
              
              onClick={() => { myStoreFunction(GET_YOURPRODUCTS_API_KEY, "yourproductscard") 
                sendYourproducts('Yourproducts')}}
            >
              My Store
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
    <header className={`header-bottom py-3 w-[100%] mb-[6rem] max-lg:hidden ${scrollDirection === 'down' ? 'scrolled-down' : 'scrolled-up'}`}>
   <div className='container-xxl'>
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
   <header className='header-mobile w-[100%] hidden max-lg:block'>
    <Navbar/>
    </header>  
    <div className='  border p-4'>{signin && <Tokenerrormodal/>}</div>
    <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'><Loading type="spin" color="#FFFFFF" height={40} width={40} />
    <p style={{ color: 'white', marginTop: '10px' }}>Please wait...</p>
  </div>}
</div>
    
    </>
  )
}

export default Header