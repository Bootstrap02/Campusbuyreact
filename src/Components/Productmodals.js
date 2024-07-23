import React, { useState, useEffect, useRef } from "react";
import { MdCancel } from "react-icons/md";
import axios from 'axios';
import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { Buttonloader } from "../Modals/Loaders";

export const Callbackmodals = ({ closeCallback, openCallbacksent, openCallbacknotsent, closeCallbacksent , closeCallbacknotsent, closeSeller }) => {
  const navigate = useNavigate();
  const CALLBACK_API_KEY = 'https://campusbuy.onrender.com/requestcallback';
  const accessedToken = JSON.parse(localStorage.getItem('userData'));
  const productState = JSON.parse(localStorage.getItem('fullproduct'));
  const [fullname, setFullname] = useState('');
  const [mobile, setMobile] = useState('');
  const [buttonloading, setButtonloading] = useState(false)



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


  const handleNameChange = (e) => {
    setFullname(e.target.value);
  };

  const handlePhoneChange = (e) => {
    setMobile(e.target.value);
  };

  const sendCallback = async (e) => {
    setButtonloading(true)
    e.preventDefault();

    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('fullname', fullname);
        formData.append('mobile', mobile);

        const response = await axiosInstance.post(`${CALLBACK_API_KEY}/${productState._id}`, formData);
        setButtonloading(false)
        closeCallback();
        openCallbacksent();
        console.log(response.data);
        setTimeout(()=>{
          closeCallback();
        }, 4000)
        
      } catch (error) {
        if (error.response && error.response.status === 403) {
          navigate('/signin');
        } else {
          openCallbacknotsent()
          setTimeout(()=>{
            closeCallbacknotsent()  
            },4000) 
          console.error('Error sending your Callback:', error);
        }
      }
    }
  };

  return (
    <div className="w-[100%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
        <div className="flex justify-center items-center gap-3 w-[100%]">
        <strong className='w-[100%] flex justify-between items-center rounded-lg text-center text-md text-black text-bold bg-[#FEBD69] p-2' >
        <h5>Input your details</h5>   
        <MdCancel onClick={closeCallback} className="ml-auto w-[30px] h-[30px]" />
        </strong>
          
        </div>
       <form onSubmit={sendCallback} className="w-[100%] flex flex-col justify-center items-center gap-2 ">
        <div className="container ">
          <input
            name="fullname"
            onChange={handleNameChange}
            className="border border-gray-600 inline-block p-2 text-black"
            type="text"
            placeholder="Your Name"
          />
        </div>
        <div>
          <input
            name="mobile"
            onChange={handlePhoneChange}
            className="border border-gray-600 inline-block p-2 text-black"
            type="tel"
            placeholder="Your Phone number"
          />
        </div>
        <button type="submit" className="border-2 border-[#379B07] p-2 rounded-md text-black inline-block container m-2">
        {buttonloading ? (<div><Buttonloader/></div>) : ('Request Callback')}
        </button>
      </form>
    </div>
  );
};
export const Messagemodals = ({ closeMessage, openMessagesent, openMessagenotsent, closeMessagesent , closeMessagenotsent, closeSeller }) => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const ws = useRef(null);
  const [buttonloading, setButtonloading] = useState(false)

  const MESSAGE_API_KEY = 'https://campusbuy.onrender.com/createmessage';

  const accessedToken = JSON.parse(localStorage.getItem('userData'));

  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy.onrender.com', 
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const setAuthToken = (token) => {
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axiosInstance.defaults.headers.common['Authorization'];
    }
  };

  if (accessedToken && accessedToken.accessToken){
    setAuthToken(accessedToken.accessToken);
  }  

  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:3000');

    ws.current.onopen = () => {
      console.log('WebSocket Client Connected');
    };

    ws.current.onmessage = (message) => {
      console.log('Received:', message.data);
    };

    ws.current.onclose = () => {
      console.log('WebSocket Client Disconnected');
    };

    return () => {
      ws.current.close();
    };
  }, []);

  const productState = JSON.parse(localStorage.getItem('mainproduct'));
  const receiver = productState.seller

  const handleMessage = (e)=>{
    setMessage(e.target.value);
  }

  const sendMessage = async(e)=> {
    setButtonloading(true)
    e.preventDefault();

    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('message', message);
        formData.append('receiver', receiver);

          console.log(formData)
        const response = await axiosInstance.post(`${MESSAGE_API_KEY}/${productState._id}`, formData);
        setButtonloading(false)
        closeMessage();
        openMessagesent();
        console.log(response.data);
        setTimeout(()=>{
        closeMessagesent()  
        },4000)        
        // Send message through WebSocket
        ws.current.send(JSON.stringify({
          type: 'new_message',
          data: response.data
        }));

      } catch (error){
        if(error.response){
          if (error.response.status === 403) {
            navigate('/signin')
            }else {
              openMessagenotsent()
              setTimeout(()=>{
        closeMessagenotsent()  
        },4000) 
              console.error('Error sending your message:', error);
              }
         }
        }
    }
  }

  return (
    <div className="w-[100%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
      <form onSubmit={sendMessage} className="w-[100%] flex flex-col justify-center items-center">
        <div className="flex  w-[100%]  flex justify-between items-center rounded-lg  text-md text-black text-bold bg-[#FEBD69] p-2">
          <label htmlFor="message">Type your message:</label>
          <MdCancel onClick={closeMessage} className="ml-auto w-[30px] h-[30px]" />
        </div>
        <textarea onChange={handleMessage} id="message" name="message" placeholder="type your message" className="border border-gray-600 container p-4 text-black" />
        <button type="submit" className="border-2 bg-[#379B07] p-2 container  m-2 ">{buttonloading ? (<div><Buttonloader/></div>) : ('Send Message')}</button>
      </form>
    </div>
  );
};

export const Trendingmessagemodals = ({ closeMessage, openMessagesent, openMessagenotsent, closeMessagesent , closeMessagenotsent, closeSeller }) => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const ws = useRef(null);
  const [buttonloading, setButtonloading] = useState(false)

  const MESSAGE_API_KEY = 'https://campusbuy.onrender.com/createmessage';

  const accessedToken = JSON.parse(localStorage.getItem('userData'));

  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy.onrender.com', 
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const setAuthToken = (token) => {
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axiosInstance.defaults.headers.common['Authorization'];
    }
  };

  if (accessedToken && accessedToken.accessToken){
    setAuthToken(accessedToken.accessToken);
  }  

  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:3000');

    ws.current.onopen = () => {
      console.log('WebSocket Client Connected');
    };

    ws.current.onmessage = (message) => {
      console.log('Received:', message.data);
    };

    ws.current.onclose = () => {
      console.log('WebSocket Client Disconnected');
    };

    return () => {
      ws.current.close();
    };
  }, []);

  const productState = JSON.parse(localStorage.getItem('fullproduct'));
  const receiver = productState.seller

  const handleMessage = (e)=>{
    setMessage(e.target.value);
  }

  const sendMessage = async(e)=> {
    setButtonloading(true)
    e.preventDefault();

    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('message', message);
        formData.append('receiver', receiver);

          console.log(formData)
        const response = await axiosInstance.post(`${MESSAGE_API_KEY}/${productState._id}`, formData);
        setButtonloading(false)
        closeMessage();
        openMessagesent();
        console.log(response.data);
        setTimeout(()=>{
        closeMessagesent()  
        },4000)
        // Send message through WebSocket
        ws.current.send(JSON.stringify({
          type: 'new_message',
          data: response.data
        }));

      } catch (error){
        if(error.response){
          if (error.response.status === 403) {
            navigate('/signin')
            }else {
              openMessagenotsent()
              setTimeout(()=>{
        closeMessagenotsent()  
        },4000) 
              console.error('Error sending your message:', error);
              }
         }
        }
    }
  }

  return (
    <div className="w-[100%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
      <form onSubmit={sendMessage} className="w-[100%] flex flex-col justify-center items-center">
        <div className="flex  w-[100%]  flex justify-between items-center rounded-lg  text-md text-black text-bold bg-[#FEBD69] p-2">
          <label htmlFor="message">Type your message:</label>
          <MdCancel onClick={closeMessage} className="ml-auto w-[30px] h-[30px]" />
        </div>
        <textarea onChange={handleMessage} id="message" name="message" placeholder="type your message" className="border border-gray-600 container p-4 text-black" />
        <button type="submit" className="border-2 bg-[#379B07] p-2 container  m-2 ">{buttonloading ? (<div><Buttonloader/></div>) : ('Send Message')}</button>
      </form>
    </div>
  );
};

export const Noticemodal = ()=> {

  const messageNotice = JSON.parse(localStorage.getItem('messagenotice'))

  return(
    <div className=''>
      <strong style={{zIndex: "4000"}} className='px-2 py-1 rounded-full bg-red-700 text-white text-[10px]'>{messageNotice}</strong>
    </div>
  )
}