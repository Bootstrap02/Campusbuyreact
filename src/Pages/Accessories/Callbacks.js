import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux'; 
import { NavLink, useNavigate } from 'react-router-dom';


const Callbacks = () => {
  const [callbackId, setCallbackId] = useState('')
  const user = JSON.parse(localStorage.getItem('userData'));
  const Callback = JSON.parse(localStorage.getItem('callbackcard'));
  console.log(Callback);
  console.log(user);
  const DELETE_CALLBACK_API_KEY= 'https://campusbuy.onrender.com/deletecallback';  
  const GET_CALLBACK_API_KEY= 'https://campusbuy.onrender.com/getcallback';  

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const sendCallback= (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });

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
  if (user && user.accessToken){
    setAuthToken(user.accessToken);
  }
  // Now, you can use axiosInstance for your requests with the token included in the headers



  const deleteCallback = async (id) => {
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        
        await setCallbackId(id)
        const response = await axiosInstance.delete(`${DELETE_CALLBACK_API_KEY}/${callbackId}`);
        const getCallback = await axiosInstance.get(GET_CALLBACK_API_KEY)
        await localStorage.setItem("callbackcard", JSON.stringify(getCallback.data));
        sendCallback('Callbacks')
        await navigate((`/mainpage/${accessedToken.id}`))
  
        alert("Deleted that Callback request!");
        console.log(response.data);
      } catch (error) {
        console.error('Error deleting your callback request:', error);
      }
    }
  };  

  return (
    <div className='container'>
      <div className='max-lg:hidden'>
        <div className='text-2xl font-bold my-4 border shadow-md inline-block w-full max-lg:text-xl'>
          <h1>Callbacks</h1>
        </div>
        <div className=" text-lg  bg-black text-white shadow-sm my-2 p-3">
            <strong>Inbox</strong> 
          </div>
        <div className='flex gap-3 m-2 p-2 w-[100%] max-lg:m-0 max-lg:p-0'>
          <div className='w-[100%]'>
            {Callback && Callback.length > 0 ? Callback.map((callback) => (
              callback.sender === user.id ? (
                <div key={callback._id} className='flex gap-6 p-3 my-3 items-center bg-#C0C9BB' style={{ borderBottom: '1px solid #C0C9BB' }}>
                  <button onClick={()=>{deleteCallback(callback._id)}} className="btn btn-danger">Delete</button> 
                  <div className='flex gap-10 items-center mb-3'>
                    <strong className='text-xl'>You sent a Callback to {callback.receiver}</strong>
                    <div>
                      <div><strong>{callback.fullname}</strong></div>
                      <div><strong>{callback.mobile}</strong> Call Now!</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={callback._id} className='flex gap-6 p-3 my-3 items-center bg-#C0C9BB' style={{ borderBottom: '1px solid #C0C9BB' }}>
                <button onClick={()=>{deleteCallback(callback._id)}} className="btn btn-danger">Delete</button> 
                  <div className='flex gap-10 items-center mb-3'>
                    <strong className='text-xl'>{callback.receiver} sent you a callback</strong>
                    <div>
                      <div><strong>{callback.fullname}</strong></div>
                      <div><strong>{callback.mobile}</strong> Call Now!</div>
                    </div>
                  </div>
                </div>
              )
            )) : (
              <p>No callbacks available</p>
            )}
          </div>
        </div>
      </div>
      <div className='hidden max-lg:block'>
        <div className='text-2xl font-bold my-4 border shadow-md inline-block w-full max-lg:text-xl'>
          <h1>Callbacks</h1>
        </div>
        <div className=" text-lg  bg-black text-white shadow-sm my-2 p-3">
            <strong>Inbox</strong> 
          </div>
        <div className='flex gap-3  p-2 w-[100%]'>
          <div className='w-[100%]'>
            {Callback && Callback.length > 0 ? Callback.map((callback, index) => (
              callback.sender === user.id ? (
                <div key={callback._id} className='flex gap-2 my-3 items-center justify-center bg-#C0C9BB' style={{ borderBottom: '1px solid #C0C9BB' }}>
                  <div className='flex flex-col gap-3 items-center mb-3 text-md'>
                   <div className='flex item-start justify-center'><button onClick={()=>{deleteCallback(callback._id)}} className="btn btn-danger"><span className='text-sm'>Delete</span></button> </div> 
                    <strong className=''>You sent a Callback to {callback.receiver}</strong>
                    <div>
                      <div><strong>{callback.fullname}</strong></div>
                      <div><strong>{callback.mobile}</strong> Call Now!</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={callback._id} className='flex gap-2 my-3 items-center justify-center bg-#C0C9BB' style={{ borderBottom: '1px solid #C0C9BB' }}>
                  <div className='flex flex-col gap-3 items-center mb-3 text-md'>
                  <div className='flex item-start justify-center'><button onClick={()=>{deleteCallback(callback._id)}} className="btn btn-danger"><span className='text-sm'>Delete</span></button> </div> 
                    <strong className=''>{callback.receiver} sent you a callback</strong>
                    <div>
                      <div><strong>{callback.fullname}</strong></div>
                      <div><strong>{callback.mobile}</strong> Call Now!</div>
                    </div>
                  </div>
                </div>
              )
            )) : (
              <p>No callbacks available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Callbacks;
