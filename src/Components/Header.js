import React, { useEffect, useState } from 'react';
import axios from "axios";
import { useDispatch } from 'react-redux';
import { NavLink, Link, useNavigate } from 'react-router-dom';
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
import { IoIosAdd } from "react-icons/io";
import { Noticemodal, GeneralNoticemodal } from './Productmodals';





const Header = ({openNav, closeNav}) => {
  const [scrollDirection, setScrollDirection] = useState('up');
const [prevScrollPos, setPrevScrollPos] = useState(0);
const [signin, setSignin] = useState(false);
const [loading, setLoading] = useState(false);
const navigate = useNavigate();
const dispatch = useDispatch();
// Move the declaration of 'university' above its usage
const accessedToken = JSON.parse(localStorage.getItem('userData'));
const Messagenotice = JSON.parse(localStorage.getItem('unreadmessage'));
const Messagesnotice = JSON.parse(localStorage.getItem('messagenotice'));
const unreadcallback = JSON.parse(localStorage.getItem("unreadcallback"));
const unreadnotification = JSON.parse(localStorage.getItem("unreadnotification"));
 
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
        label: "All Universities",
        value: "All Universities",
       };
      localStorage.setItem("universities", JSON.stringify(university));
  }

  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy-backend-nkmx.onrender.com', // Replace with your API base URL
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
  
const GET_WISHLIST_API_KEY= "https://campusbuy-backend-nkmx.onrender.com/getwishlist";  
const GET_NOTIFICATIONS_API_KEY= "https://campusbuy-backend-nkmx.onrender.com/getnotification";
const GET_MESSAGES_API_KEY= "https://campusbuy-backend-nkmx.onrender.com/getconversations";
const GET_CALLBACK_API_KEY= "https://campusbuy-backend-nkmx.onrender.com/getcallback";
const GET_YOURPRODUCTS_API_KEY= "https://campusbuy-backend-nkmx.onrender.com/getyourproduct";  
  
useEffect(() => {
  const getApis = async () => {
    try {
      if (accessedToken && accessedToken.accessToken) {
        const yourReferrals = await axiosInstance.get("https://campusbuy-backend-nkmx.onrender.com/getyourreferrals");
        localStorage.setItem('referrals', JSON.stringify(yourReferrals.data));
      }
    } catch (error) {
      console.error('Error getting APIs:', error);
    }
  };
  getApis();
}, []);  

  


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
      await localStorage.setItem(store, JSON.stringify(response.data));
      
      // Check if 'id' property exists in accessedToken before navigating
      if (accessedToken.id ? accessedToken.id : accessedToken._id) {
        navigate(`/mainpage/${accessedToken.id ? accessedToken.id : accessedToken._id}`);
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



const accountNavigate = async () => {
  try {
    if (accessedToken) {
      // Check if 'id' property exists in accessedToken before navigating
      if (accessedToken.id ? accessedToken.id : accessedToken._id) {
        navigate(`/mainpage/${accessedToken.id ? accessedToken.id : accessedToken._id}`);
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
    console.log(selectedOption)
  }
}, [selectedOption]);
useEffect(() => {
  const Getsearchinputs= async()=> {
    const response = await axios.get("https://campusbuy-backend-nkmx.onrender.com/getsearchinputs");
      localStorage.setItem('searchinputs', JSON.stringify(response.data));
  }
  Getsearchinputs();
}, []);
const trendingProducts = async () => {
  try {
    console.log(universities)
    const TRENDING_PRODUCTS_API_KEY = `https://campusbuy-backend-nkmx.onrender.com/getproducts?university=${selectedOption.value}&premiumServices=true`;
    const ALL_TRENDING_PRODUCTS_API_KEY = 'https://campusbuy-backend-nkmx.onrender.com/getpremiumlatestproducts';

    const response = await axios.get(selectedOption.value === "All Universities" ? ALL_TRENDING_PRODUCTS_API_KEY : TRENDING_PRODUCTS_API_KEY);
    
    if (response.data) {
     await localStorage.setItem('trendingproducts', JSON.stringify(response.data.data)); 
        console.log(response.data)
       window.location.reload(); // Reload the page after updating localStorage
    }
  } catch (error) {
    if (error.response && error.response.status === 404) {
      localStorage.removeItem('trendingproducts');
    } else {
      console.error('Error fetching trending products:', error);
    }
  }
};

const changeSchool = (selectedOption) => {
  if (selectedOption) {
    setSelectedOption(selectedOption);
    console.log(selectedOption)
    localStorage.setItem("universities", JSON.stringify(selectedOption));
  } else {
    localStorage.setItem("universities", JSON.stringify({label:"All Universities", value:"All Universities"}));
  }
};

const customStyles = {
  control: (provided, state) => ({
    ...provided,
    minHeight: 40,
    background: 'rgba(255,255,255,0.05)',
    borderColor: state.isFocused ? '#FEBD69' : 'rgba(255,240,215,0.2)',
    borderWidth: 1,
    borderRadius: 999,
    boxShadow: 'none',
    cursor: 'pointer',
    ':hover': { borderColor: '#FEBD69' },
  }),
  placeholder: (provided) => ({ ...provided, color: '#FBF3E4', fontWeight: 500, fontSize: '14px' }),
  singleValue: (provided) => ({ ...provided, color: '#FBF3E4', fontSize: '14px' }),
  input: (provided) => ({ ...provided, color: '#FBF3E4' }),
  indicatorSeparator: () => ({ display: 'none' }),
  dropdownIndicator: (provided) => ({ ...provided, color: '#B9B0A3' }),
  clearIndicator: (provided) => ({ ...provided, color: '#B9B0A3' }),
  menu: (provided) => ({
    ...provided,
    background: '#232026',
    border: '1px solid rgba(255,240,215,0.2)',
    borderRadius: 16,
    overflow: 'hidden',
    zIndex: 4000,
  }),
  option: (provided, state) => ({
    ...provided,
    cursor: 'pointer',
    color: state.isFocused ? '#FEBD69' : '#FBF3E4',
    background: state.isFocused ? 'rgba(254,189,105,0.14)' : 'transparent',
  }),
};





  const sendWishlist = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendNotifications = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendAccount = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendMessages = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendYourproducts = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendCallbacks = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendMystore = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });

  
  
  return (
    <>
    <header className='cb-header max-lg:hidden'>
      <div className='cb-header-inner'>
        <Link to='/' className='cb-brand' aria-label='Campusify home'>
          <img src='https://res.cloudinary.com/dtthdh8tb/image/upload/v1728298440/logo_erit8k.png' alt='' />
          <span>Campusify</span>
        </Link>

        <nav className='cb-links' aria-label='Main'>
          <NavLink to='/' end>Home</NavLink>
          <NavLink to='/about'>About us</NavLink>
          <NavLink to='/contact'>Contact</NavLink>
          <NavLink to='/faqs'>FAQs</NavLink>
        </nav>

        <div className='cb-actions'>
          <div className='cb-school'>
            <Select
              classNamePrefix='cb-school-select'
              aria-label='Choose your school'
              value={selectedOption ? selectedOption : university.value}
              onChange={changeSchool}
              options={universities.map((university) => ({
                value: university.title,
                label: university.title,
              }))}
              placeholder={selectedOption ? selectedOption : university.value}
              isClearable
              styles={customStyles}
            />
          </div>

          <button onClick={postProduct} className='sell-something-button' type='button'>
            <IoIosAdd className='header-react-icons-add' aria-hidden='true' />
            <span>Sell</span>
          </button>

          <a
            className='cb-icon-btn'
            role='button'
            tabIndex={0}
            aria-label='Notifications'
            onClick={() => {
              loggedinOrOut(GET_NOTIFICATIONS_API_KEY, 'notificationscard');
              sendNotifications('Notifications');
            }}
          >
            <IoMdNotifications />
          </a>

          <div className='dropdown'>
            <button
              className='cb-icon-btn dropdown-toggle dropdown-toggle-no-caret'
              type='button'
              id='dropdownMenuButton1'
              data-bs-toggle='dropdown'
              aria-expanded='false'
              aria-label='Your account menu'
            >
              <RiAccountPinBoxFill />
            </button>
            <ul className='dropdown-menu dropdown-menu-end' aria-labelledby='dropdownMenuButton1'>
              <li><a className='dropdown-item' onClick={() => { accountNavigate(); sendAccount('Account'); }}>Account</a></li>
              <li>
                <a className='dropdown-item' onClick={() => { loggedinOrOut(GET_MESSAGES_API_KEY, 'conversationscard'); sendMessages('Messages'); }}>Messages</a>
                {Messagesnotice ? <div style={{ position: 'absolute', top: '20%', right: '15%' }}><Noticemodal /></div> : null}
              </li>
              <li><a className='dropdown-item' onClick={() => { loggedinOrOut(GET_YOURPRODUCTS_API_KEY, 'yourproductscard'); sendYourproducts('Yourproducts'); }}>My Products</a></li>
              <li><a className='dropdown-item' onClick={() => { loggedinOrOut(GET_CALLBACK_API_KEY, 'callbackcard'); sendCallbacks('Callbacks'); }}>Callbacks</a></li>
              <li><a className='dropdown-item' onClick={() => { loggedinOrOut(GET_WISHLIST_API_KEY, 'wishlistcard'); sendWishlist('Wishlist'); }}>Wishlist</a></li>
              <li><a className='dropdown-item' onClick={() => { loggedinOrOut(GET_YOURPRODUCTS_API_KEY, 'yourproductscard'); sendMystore('Mystore'); }}>My Store</a></li>
            </ul>
          </div>

          <a onClick={loginOrOut} className='cb-signin' role='button' tabIndex={0}>
            {accessedToken ? 'Sign out' : 'Sign in'}
          </a>
        </div>
      </div>
    </header>

   <header className='header-mobile  hidden max-lg:block'>
    <Navbar openNav={openNav} closeNav={closeNav}/>
    </header>  
    {signin && <div className='  border p-4'><Tokenerrormodal/></div>}
    <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'><Loading type="spin" color="#FFFFFF" height={40} width={40} />
    <p style={{ color: 'white', marginTop: '10px' }}>Please wait...</p>
  </div>}
</div>
    
    </>
  )
}

export default Header



 

        

