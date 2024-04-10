import React, { useState, useEffect } from 'react';
import { Conversations } from '../../Components/Productcards';
import axios from'axios';
import { Yourproductsmobilecards } from '../../Components/Productcards';

const Messages = () => {
  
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

const storedUserData = JSON.parse(localStorage.getItem('userData')); 
const CONVERSATIONS_API_KEY = 'https://campusbuy.onrender.com/getconversations'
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
if (storedUserData && storedUserData.accessToken){
  setAuthToken(storedUserData.accessToken);
}
// Now, you can use axiosInstance for your requests with the token included in the headers

  useEffect(() => {
    const getconversations = async() => {
    const response = await axiosInstance.get(CONVERSATIONS_API_KEY)
   localStorage.setItem("conversationscard", JSON.stringify(response.data));
  }
  },[])


  return (
    <div>
      <div className='max-lg:hidden  container'>
      <div className='text-2xl text-bold my-4  '>
        <h1>Messages</h1>
      </div>
      <div className=" text-lg flex  bg-black text-white shadow-sm my-2 p-3 justify-between items-center">
            <div><strong>Inbox</strong></div> <div><strong>Date</strong></div>
          </div>
      {/* <div className='flex justify-between m-2 px-2 py-4  max-lg:m-0 max-lg:p-0' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <div className='flex gap-3'>
          <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAllToggle} />
          <button>Mark all</button>
        </div>
        <button className='p-2 m-2 btn-danger rounded-md border'>Delete</button>
      </div> */}
      <div className='flex flex-col gap-3 m-2 px-2 py-4 w-[100%]'>
        <Conversations  />
      </div>
      
      </div>

      <div className='hidden max-lg:block'>
      <div className='text-2xl text-bold my-4  '>
        <h1>Messages</h1>
      </div>
      <div className=" text-lg flex  bg-black text-white shadow-sm my-2 p-3 justify-between items-center">
            <div><strong>Inbox</strong></div> <div><strong>Date</strong></div>
          </div>
      {/* <div className='flex justify-between m-2  py-4  ' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <div className='flex gap-3'>
          <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAllToggle} />
          <button>Mark all</button>
        </div>
        <button className='p-2 m-2 btn-danger rounded-md border'>Delete</button>
      </div>  */}
     <div className='flex flex-col gap-3   '>
        <Conversations  />
      </div> 

      </div>
    </div>
  );
}

export default Messages;
