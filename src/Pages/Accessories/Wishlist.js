import React, { useState, useEffect } from 'react';
import axios from 'axios'
import { useDispatch } from 'react-redux';
import { Wishlistcards } from '../../Components/Productcards';
import { Productcard } from '../../Components/Productcards';
import { Wishlistmobilecards } from '../../Components/Productcards';
import { Mobileproductcard } from '../../Components/Productcards';
import {Card} from '../../Constants/images';

const Wishlist = () => {
  // const [isCheckedAll, setIsCheckedAll] = useState(false);
  // const [isCheckedList, setIsCheckedList] = useState(Array(Card.length).fill(false));

  // const handleMarkAllToggle = () => {
  //   const newIsCheckedAll = !isCheckedAll;
  //   setIsCheckedAll(newIsCheckedAll);
  //   setIsCheckedList(Array(Card.length).fill(newIsCheckedAll));
  // };

  // const handleCheckboxToggle = (index) => {
  //   const newIsCheckedList = [...isCheckedList];
  //   newIsCheckedList[index] = !newIsCheckedList[index];
  //   setIsCheckedList(newIsCheckedList);
  //   setIsCheckedAll(newIsCheckedList.every((isChecked) => isChecked));
  // };

  const [wishlistData, setWishlistData] = useState([]);
  const storedUserData = JSON.parse(localStorage.getItem('userData'));
  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/getwishlist';


  // useEffect(() => {
  //   const axiosInstance = axios.create({
  //     baseURL: 'https://campusbuy.onrender.com',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //   });
  
  //   const setAuthToken = (token) => {
  //     if (token) {
  //       axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  //     } else {
  //       delete axiosInstance.defaults.headers.common['Authorization'];
  //     }
  //   };
  
  //   if (storedUserData && storedUserData.accessToken) {
  //     setAuthToken(storedUserData.accessToken);
  //   }
  
  //   const getWishlist = async () => {
  //     try {
  //       const response = await axiosInstance.get(WISHLIST_API_KEY);
  //       setWishlistData(response.data);
  //     } catch (error) {
  //       console.error('Error fetching wishlist:', error);
  //     }
  //   };
  
  //   getWishlist();
  // }, [storedUserData.accessToken]);
  
  return (
    <div>
      <div className='max-lg:hidden'>
      <div className='text-2xl text-bold my-4  '>
        <h1>Wishlist</h1>
      </div>
      {/* <div className='flex justify-between m-2 px-2 py-4  max-lg:m-0 max-lg:p-0' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <div className='flex gap-3'>
          <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAllToggle} />
          <button>Mark all</button>
        </div>
        <button className='p-2 m-2 btn-danger rounded-md border'>Delete</button>
      </div> */}
      <div className='flex flex-col gap-3 m-2 px-2 py-4  max-lg:m-0 max-lg:p-0'>
        <Wishlistcards /* isCheckedList={isCheckedList} onCheckboxToggle={handleCheckboxToggle} */ />
      </div>

      <div className='container mt-6'>
         <div className='w-[100%] my-4 text-4xl text-center max-lg:m-0 max-lg:text-xl  trending-products'>
         <h2>Other products you might like</h2>
       </div>
       <div className='flex-wrap flex justify-center'> <Productcard/></div>
            </div>
      </div>

      <div className='hidden max-lg:block'>
      <div className='text-2xl text-bold my-4  '>
        <h1>Wishlist</h1>
      </div>
      {/* <div className='flex justify-between m-2  py-4  ' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <div className='flex gap-3'>
          <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAllToggle} />
          <button>Mark all</button>
        </div>
        <button className='p-2 m-2 btn-danger rounded-md border'>Delete</button>
      </div> */}
      <div className='flex flex-col gap-3   '>
        <Wishlistmobilecards /* isCheckedList={isCheckedList} onCheckboxToggle={handleCheckboxToggle} */ />
      </div>

      <div className=' my-6'>
         <div className='w-[100%] my-4 text-2xl text-center trending-products'>
         <h2>Other products you might like</h2>
       </div>
       <div className='flex-wrap flex justify-center'> <Mobileproductcard/></div>
            </div>

      </div>
    </div>
  );
}

export default Wishlist;
