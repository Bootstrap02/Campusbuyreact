import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Notification } from '../../Constants/images';

const Notifications = () => {
  const [isCheckedAll, setIsCheckedAll] = useState(false);
  const [isCheckedList, setIsCheckedList] = useState(Array(Notification.length).fill(false));

  const handleMarkAsReadToggle = () => {
    const newIsCheckedAll = !isCheckedAll;
    setIsCheckedAll(newIsCheckedAll);
    setIsCheckedList(Array(Notification.length).fill(newIsCheckedAll));
  };

  const handleCheckboxToggle = (index) => {
    const newIsCheckedList = [...isCheckedList];
    newIsCheckedList[index] = !newIsCheckedList[index];
    setIsCheckedList(newIsCheckedList);
    setIsCheckedAll(newIsCheckedList.every((isChecked) => isChecked));
  };

  const storedUserData = JSON.parse(localStorage.getItem('userData')); 
  const NOTIFICATION_API_KEY = 'https://campusbuy.onrender.com/getnotification'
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
      const getNotification = async() => {
      const response = await axiosInstance.get(NOTIFICATION_API_KEY)
      console.log(response.data);
      }
    },[])



  return (
    <div className='container'>
      <div className='max-lg:hidden'>
      <div className='text-2xl text-bold my-4 border shadow-md inline-block w-full max-lg:text-xl'>
        <h1>Notifications</h1>
      </div>
      <div className='flex gap-3 m-2 px-2 py-4  max-lg:m-0 max-lg:p-0' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAsReadToggle} />
        <button>Mark as Read</button>
      </div>
      <div className='flex gap-3 m-2 p-2 w-[100%]  max-lg:m-0 max-lg:p-0'>
        <div className='w-[100%]'>
          {Notification.map((notice, index) => (
            <div key={index} className='flex gap-4 my-3 items-center bg-#C0C9BB' style={{ borderBottom: '1px solid #44444494' }}>
              <div><input type="checkbox" checked={isCheckedList[index]} onChange={() => handleCheckboxToggle(index)} /></div>
              <div className='flex gap-3 items-center mb-3'>
                <img src={notice.image} width={70} />
                <div>
                  <div><strong>{notice.title}</strong> Check Now!</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
      <div className='hidden max-lg:block'>
      <div className='text-xl text-bold my-4 border shadow-md inline-block w-full '>
        <h1>Notifications</h1>
      </div>
      <div className='flex gap-3 ' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAsReadToggle} />
        <button>Mark as Read</button>
      </div>
      <div className='flex   w-[100%]  '>
        <div className='w-[100%]'>
          {Notification.map((notice, index) => (
            <div key={index} className='flex my-3 gap-3 items-center justify-start bg-#C0C9BB' style={{ borderBottom: '1px solid #44444494' }}>
              <div><input type="checkbox" checked={isCheckedList[index]} onChange={() => handleCheckboxToggle(index)} /></div>
              <div className='flex gap-3 items-center mb-3'>
                <img src={notice.image} width={50} />
                <div>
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

export default Notifications;


