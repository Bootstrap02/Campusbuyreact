import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Callback } from '../../Constants/images';

const Callbacks = () => {
  const [isCheckedAll, setIsCheckedAll] = useState(false);
  const [isCheckedList, setIsCheckedList] = useState(Array(Callback.length).fill(false));

  const handleMarkSeenToggle = () => {
    const newIsCheckedAll = !isCheckedAll;
    setIsCheckedAll(newIsCheckedAll);
    setIsCheckedList(Array(Callback.length).fill(newIsCheckedAll));
  };

  const handleCheckboxToggle = (index) => {
    const newIsCheckedList = [...isCheckedList];
    newIsCheckedList[index] = !newIsCheckedList[index];
    setIsCheckedList(newIsCheckedList);
    setIsCheckedAll(newIsCheckedList.every((isChecked) => isChecked));
  };

  const storedUserData = JSON.parse(localStorage.getItem('userData')); 
  const CALLBACK_API_KEY = 'https://campusbuy.onrender.com/requestcallback'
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
  setAuthToken(storedUserData.accessToken);
  if (storedUserData && storedUserData.accessToken){
    setAuthToken(storedUserData.accessToken);
  }
  
  // Now, you can use axiosInstance for your requests with the token included in the headers
  
    useEffect(() => {
      const getCallback = async() => {
      const response = await axiosInstance.get(CALLBACK_API_KEY)
      console.log(response.data);
      }
    },[])



  return (
    <div className='container'>
      <div className='max-lg:hidden'>
      <div className='text-2xl font-bold my-4 border shadow-md inline-block w-full  max-lg:text-xl'>
        <h1>Callbacks</h1>
      </div>
      <div className='flex gap-3 m-2 px-2 py-4  max-lg:m-0 max-lg:p-0' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <input type="checkbox" checked={isCheckedAll} onChange={handleMarkSeenToggle} />
        <button>Mark Seen</button>
      </div>
      <div className='flex gap-3 m-2 p-2 w-[100%]  max-lg:m-0 max-lg:p-0'>
        <div className='w-[100%]'>
          {Callback.map((notice, index) => (
            <div key={index} className='flex gap-4 my-3 items-center bg-#C0C9BB' style={{ borderBottom: '1px solid #C0C9BB' }}>
              <div><input type="checkbox" checked={isCheckedList[index]} onChange={() => handleCheckboxToggle(index)} /></div>
              <div className='flex gap-3 items-center mb-3'>
                <img src={notice.image} width={70} />
                <div>
                  <div><strong>{notice.name}</strong></div>
                  <div><strong>{notice.title}</strong> Check Now!</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
      <div className='hidden max-lg:block'>
      <div className='text-xl font-bold my-4 border shadow-md inline-block w-full '>
        <h1>Callbacks</h1>
      </div>
      <div className='flex gap-3   ' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <input type="checkbox" checked={isCheckedAll} onChange={handleMarkSeenToggle} />
        <button>Mark All Seen</button>
      </div>
      <div className='flex gap-3  w-[100%]  '>
        <div className='w-[100%]'>
          {Callback.map((notice, index) => (
            <div key={index} className='flex  my-3 gap-3 items-center justify-start bg-#C0C9BB' style={{ borderBottom: '1px solid #C0C9BB' }}>
              <div><input type="checkbox" checked={isCheckedList[index]} onChange={() => handleCheckboxToggle(index)} /></div>
              <div className='flex gap-3 items-center mb-3'>
                <img src={notice.image} width={50} />
                <div>
                  <div><strong>{notice.name}</strong></div>
                  <div>{notice.title} <strong> Check Now!</strong></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}

export default Callbacks;
