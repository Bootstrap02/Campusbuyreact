import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { Miniheader, Minifooter } from '../../Components/Subheaders';
import Account from './Account';
import Wishlist from './Wishlist';
import Notifications from './Notifications';
import Messages from './Messages';
import Callbacks from './Callbacks';
import Yourproducts from './Yourproducts';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../../Modals/Tips';
import { Editproduct } from '../../Components/Editproduct';


const Mainpage = () => {
  const [activeComponent, setActiveComponent] = useState(); // Initial active component
  const [modal, setModal] = useState(false);

  const updateProduct = useSelector(state => state.editProduct.editProduct);

  const openModal = () => {
    if (updateProduct === 'Editproduct') {
      setModal(true);
    }
  };
  openModal();

  const accessedToken = JSON.parse(localStorage.getItem('userData'));



  const GET_WISHLIST_API_KEY= "https://campusbuy.onrender.com/getwishlist";  
const GET_NOTIFICATIONS_API_KEY= "https://campusbuy.onrender.com/getnotification";
const GET_MESSAGES_API_KEY= "https://campusbuy.onrender.com/getconversations";
const GET_CALLBACK_API_KEY= "https://campusbuy.onrender.com/getcallback";
const GET_YOURPRODUCTS_API_KEY= "https://campusbuy.onrender.com/getyourproduct";
  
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

  const handleNavLinkClick = (componentName) => {
    setActiveComponent(componentName);
  };

   const returnedPage = useSelector(state => state.activePage.activePage);

    // Use the result in a meaningful way
    const navigate = useNavigate();
   
    useEffect(() => {
      // Set the active component when the returnedPage changes
      setActiveComponent(returnedPage);
    }, [returnedPage]);

const loadPage = async (API, store) => {
        try {

          if (accessedToken) {
            const response = await axiosInstance.get(API);
            console.log(response.data);
            await localStorage.setItem(store, JSON.stringify(response.data));
          }
        } catch (error) {
          console.error('Error navigating to Your Account:', error);
        }
      };

    
  const renderComponent = () => {
    switch (activeComponent) {
      case 'Account':
        return <Account />;
      case 'Wishlist':
        loadPage(GET_WISHLIST_API_KEY, "wishlistcard")
        return <Wishlist />;
      case 'Notifications':
        loadPage(GET_NOTIFICATIONS_API_KEY, "wishlistcard")
        return <Notifications />;
      case 'Messages':
        loadPage(GET_MESSAGES_API_KEY, "conversationscard")
        return <Messages />;
      case 'Yourproducts':
        loadPage(GET_YOURPRODUCTS_API_KEY, "yourproductscard")
        return <Yourproducts />;
      case 'Callbacks':
        loadPage(GET_CALLBACK_API_KEY, "callbackcard")
        return <Callbacks />;
      default:
        return null;
    }
  };
  
  
  
  const { id } = useParams();

  useEffect(() => {
    // Check if the userId matches the id from useParams
    const storedUserData = JSON.parse(localStorage.getItem('userData'));

    if (storedUserData && storedUserData.id) {
      // Use the stored user data id as a parameter for the route
      navigate(`/mainpage/${storedUserData.id}`);
    }
  }, [navigate]);
  
    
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
    <div className='text-center container mb-[4rem]'>
      <div className='max-lg:hidden'><Miniheader /></div>
      <div className='container'>
        <div className='row max-lg:hidden '>
        <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

          <div className='col-2 m-2 flex flex-col gap-2 '>
            <NavLink
              className='m-2 p-2 border border-gray-400   '
              onClick={() => handleNavLinkClick('Account')}
              activeClassName='active-link'
            >
              Account
            </NavLink>
            <NavLink
              className='m-2 p-2 border border-gray-400  '
              onClick={() => handleNavLinkClick('Wishlist')}
              activeClassName='active-link'
            >
              Wishlist
            </NavLink>
            <NavLink
              className='m-2 p-2 border border-gray-400  '
              onClick={() => handleNavLinkClick('Notifications')}
              activeClassName='active-link'
            >
              Notifications
            </NavLink>
            <NavLink
              className='m-2 p-2 border border-gray-400  '
              onClick={() => handleNavLinkClick('Messages')}
              activeClassName='active-link'
            >
              Messages
            </NavLink>
            <NavLink
              className='m-2 p-2 border border-gray-400  '
              onClick={() => handleNavLinkClick('Yourproducts')}
              activeClassName='active-link'
            >
              Your Products
            </NavLink>
            <NavLink
              className='m-2 p-2 border border-gray-400  '
              onClick={() => handleNavLinkClick('Callbacks')}
              activeClassName='active-link'
            >
              Callback Requests
            </NavLink>
          </div>
          <div className='col-9 m-2 shadow-md border border-gray-400'>{renderComponent()}</div>
        </div>
        <div>
          {modal && <Editproduct  />}
        </div>
        
      </div>
      <div className='w-[100%] hidden max-lg:block my-4'>
        <div className='row '>
        <div style={{zIndex:"4000"}} className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
          <div className='w-[20%]  flex flex-col gap-2 justify-start items-center text-sm '>
            <NavLink
              className=' border border-gray-400 text-center p-2 '
              onClick={() => handleNavLinkClick('Account')}
              activeClassName='active-link'
            >
              Account
            </NavLink>
            <NavLink
              className=' border border-gray-400 text-center p-2  '
              onClick={() => handleNavLinkClick('Wishlist')}
              activeClassName='active-link'
            >
              Wishlist
            </NavLink>
            <NavLink
              className=' border border-gray-400 text-center p-2  '
              onClick={() => handleNavLinkClick('Notifications')}
              activeClassName='active-link'
            >
              Notifications
            </NavLink>
            <NavLink
              className=' border border-gray-400 text-center p-2  '
              onClick={() => handleNavLinkClick('Messages')}
              activeClassName='active-link'
            >
              Messages
            </NavLink>
            <NavLink
              className=' border border-gray-400 text-center p-2  '
              onClick={() => handleNavLinkClick('Yourproducts')}
              activeClassName='active-link'
            >
              Your Products
            </NavLink>
            <NavLink
              className=' border border-gray-400 text-center p-2  '
              onClick={() => handleNavLinkClick('Callbacks')}
              activeClassName='active-link'
            >
              Callbacks
            </NavLink>
          </div>
          <div className='w-[80%] shadow-md border border-gray-400'>{renderComponent()}</div>
        </div>
      </div>
      <div>
          {modal && <Editproduct  />}
        </div>
       
      <div className=''><Minifooter /></div>
    </div>
  );
};

export default Mainpage;