import React, { useState, useEffect } from 'react';
import { Conversations } from '../../Components/Productcards';
import axios from'axios';
import { MdAccountCircle } from "react-icons/md";


const Messages = () => {
const storedUserData = JSON.parse(localStorage.getItem('userData')); 
const messageNotice = JSON.parse(localStorage.getItem('messagenotice'))
const CONVERSATIONS_API_KEY = 'https://campusbuy.onrender.com/getconversations'
const avatar= {
  borderRadius: '50%',
  border: "3px solid #5D1523",
  width: "35%",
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
      <div className='max-lg:hidden  w-[100%]'>
      <div className='text-2xl text-bold my-4  '>
      <div className='flex justify-between items-center w-[60%]'><strong className='text-[#FEBD69] text-lg'>All Messages{`(${messageNotice})`}</strong>
      <div className="flex justify-center items-center relative">
  {storedUserData && storedUserData.image && storedUserData.image[0] ? (
    <div className='flex justify-center gap-4 items-center text-sm'>
      <img src={storedUserData.image[0]} alt="Avatar" style={avatar} />
          <strong >{storedUserData.firstname}</strong>
</div>
  ) : (
    <div className='flex gap-4 items-center justify-center'>
      <MdAccountCircle className="w-[100%] text-[3.5rem] text-[#FEBD69]" />
          <strong className='text-black text-sm'>{storedUserData.firstname}</strong>
</div>
  )}
</div>
      </div>
      </div>
      <div className='w-[100%] flex'>
        <div className='flex flex-col gap-1  p-2 w-[40%]'>
        <Conversations  />
      </div>
      <div></div>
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
