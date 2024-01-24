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
        <NavLink to='/'><span>Home</span></NavLink>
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
  const university = JSON.parse(localStorage.getItem('universities'));
  const SEARCH_API_KEY = `https://campusbuy.onrender.com/searchproducts?university=${university.value}&search=${searchValue}`;

  const openSuccessMessage = () => {
    setSuccessMessage('Product posted sent!');
  };

  const closeSuccessMessage = () => {
    setSuccessMessage(false);
  };

  useEffect(() => {
    if (!university){
    localStorage.setItem("universities", JSON.stringify({label:"University of Benin, Benin-city", value:"University of Benin, Benin-city"}));
   console.log(university)
    }
  }, [])

  const accessedToken =   JSON.parse(localStorage.getItem('userData'));

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });
  const moveForward = async () => {
    try {
      const response = await axios.get(SEARCH_API_KEY);
      await sendSearchKeyword(searchValue)
      console.log(SEARCH_API_KEY)
      console.log(response.data);
      await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
      navigate(`/search/${university.value}/${searchValue}`);
    } catch (error) {
      console.error('Error moving forward:', error);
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

   
  return(
    <div className='container'>
    <header className=' w-[100%] mini-header-upper py-3 max-lg:hidden '>
<div className=''>
  <div className='row justify-between'>
    <div className='col-2'>
      <Link><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1704969298/Campusbuy/logo_2_da3hm7.png' width={70} alt='logo'/></Link>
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
          <button  onClick={moveForward} className='input-group-text p-3' id='basic-addon2'>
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
        <RiAccountPinBoxFill className='header-react-icons' />{' '}
        <span className='text-white'> Account</span>
      </div>
    </button>
    <ul className='dropdown-menu' aria-labelledby='dropdownMenuButton1'>
      <li>
        <NavLink
          className='dropdown-item'
          to='/mainpage'
          
          >
          Account
        </NavLink>
      </li>
      <li>
        <NavLink
          className='dropdown-item'
          to='/mainpage/messages'
          
        >
          Messages
        </NavLink>
      </li>
      <li>
            <NavLink
              className='dropdown-item'
              to='/mainpage'

>
              Your Products
            </NavLink>
          </li>
      <li>
        <NavLink
          className='dropdown-item'
          to='/mainpage/callbacks'
          
        >
          Callbacks
        </NavLink>
      </li>
      <li>
        <NavLink className='dropdown-item' to='signin'>
          Sign up/Sign in
        </NavLink>
      </li>
    </ul>
  </div>
  <div className='col-3'>
    <NavLink
      to='/mainpage'
      className='bg-secondary p-1 flex gap-2 justify-center items-center mx-4'
      
    >
      <FaHeart className='header-react-icons' />
      <span className=' text-white'> Wishlist</span>
    </NavLink>
  </div>
  <div className='col-3'>
    <NavLink
      to='/mainpage'
      className='bg-secondary p-1 flex gap-2 justify-center items-center'
     
     
    >
      <IoMdNotifications className='header-react-icons' />
      <span className=' text-white'> Notification</span>
    </NavLink>
  </div>
  <div className='col-3'>
    <NavLink to=''>
      <button className='p-2 sell-product-btn btn-warning text-black' onClick={postProduct}>Sell Something</button>
    </NavLink>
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
    <NavLink to='/'><span  className=' text-white'>Home</span></NavLink>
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
            <div><NavLink to='/' className='flex  flex-col gap-1 justify-center items-center'><MdHome className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  Home</span></NavLink></div>           
            <div><NavLink to='/faqs' className='flex  flex-col gap-1 justify-center items-center'><BsFillQuestionCircleFill  className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  FAQs</span></NavLink></div>
            <div><NavLink to='/about' className='flex  flex-col gap-1 justify-center items-center'><TbWorld className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  About</span></NavLink></div>
            <div><NavLink to='/contact' className='flex  flex-col gap-1 justify-center items-center'><MdAddIcCall  className='mobile-footer-react-icons'/>  <span  className='text-white text-[10px]'>  Contact</span></NavLink></div>
            </div>
    </footer>
  </>
  )
}