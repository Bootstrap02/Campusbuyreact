import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Productdetails } from './Productdetails';
import Productstatus from './Productstatus';
import Contactinformation from './Contactinformation';
import Pricing from './Pricing';
import Productimages from './Productimages';

const Nav = () => {
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
    const [activeComponent, setActiveComponent] = useState('Productdetails'); // Initial active component
    const [modal, setModal] = useState(false);
    const [activeTip, setActiveTip] = useState(null);
  
  
//     const GET_WISHLIST_API_KEY= "https://campusbuy.onrender.com/getwishlist";  
//   const GET_NOTIFICATIONS_API_KEY= "https://campusbuy.onrender.com/getnotification";
//   const GET_MESSAGES_API_KEY= "https://campusbuy.onrender.com/getconversations";
//   const GET_CALLBACK_API_KEY= "https://campusbuy.onrender.com/getcallback";
//   const GET_YOURPRODUCTS_API_KEY= "https://campusbuy.onrender.com/getyourproduct";
    
//   const axiosInstance = axios.create({
//     baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
//     headers: {
//       'Content-Type': 'application/json',
//       // Other default headers can be added here
//     },
//   });
  
//   // Function to set JWT token in the headers
//   const setAuthToken = (token) => {
//     if (token) {
//       axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//     } else {
//       delete axiosInstance.defaults.headers.common['Authorization'];
//     }
//   };
  
//   // Use this function to set the token when the user logs in or the token is available
//   if (accessedToken && accessedToken.accessToken){
//     setAuthToken(accessedToken.accessToken);
//   }  
  // Now, you can use axiosInstance for your requests with the token included in the headers
  
    const handleNavLinkClick = (componentName) => {
      setActiveComponent(componentName);
    };
  
  
      
  
      
    const renderComponent = () => {
      switch (activeComponent) {
        case 'Productdetails':
          return <Productdetails setActiveComponent={setActiveComponent} />;
        case 'Productstatus':
            return <Productstatus setActiveComponent={setActiveComponent} />;
        case 'Contactinformation':
            return <Contactinformation setActiveComponent={setActiveComponent} />;
        case 'Pricing':
            return <Pricing setActiveComponent={setActiveComponent} />;
        case 'Productimages':
            return <Productimages setActiveComponent={setActiveComponent} />;
        default:
          return null;
      }
    };  

  return (
   <div className='mx-4 p-2 container '>
        <div className='flex justify-end items-center gap-[12rem] '>
        <div className='flex p-2 gap-8 mx-4 my-2 justify-start items-center text-white text-bold '>
        <NavLink   style={{borderBottom: activeComponent === 'Productdetails' ? '2px solid #40EF14' : 'none'}} 
        onClick={() => handleNavLinkClick('Productdetails')}activeClassName='active-link'>Product details</NavLink>

  <NavLink style= {{borderBottom: activeComponent === 'Productstatus'? '2px solid #40EF14' : 'none'}}
  onClick={() => handleNavLinkClick('Productstatus' )}activeClassName='active-link'>Status</NavLink>

  <NavLink style= {{borderBottom: activeComponent === 'Contactinformation'? '2px solid #40EF14' : 'none'}}
  onClick={() => handleNavLinkClick('Contactinformation' )}activeClassName='active-link'>Contact</NavLink>
            
            <NavLink style= {{borderBottom: activeComponent === 'Pricing'? '2px solid #40EF14' : 'none'}}
  onClick={() => handleNavLinkClick('Pricing')}activeClassName='active-link'>Pricing</NavLink>
  
  <NavLink style= {{borderBottom: activeComponent === 'Productimages'? '2px solid #40EF14' : 'none'}}
  onClick={() => handleNavLinkClick('Productimages')}activeClassName='active-link'>Images</NavLink>
        </div>
        <NavLink to='/contact' className=' text-[#FEBD69] '>Help</NavLink>
        </div>
    <div className=' m-2 w-[50%] my-[4rem] '>{renderComponent()}</div>



   </div>
  )
}

export default Nav
