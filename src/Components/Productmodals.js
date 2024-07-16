import React, { useState, useEffect, useRef } from "react";
import { MdCancel } from "react-icons/md";
import axios from 'axios';
import { useParams, NavLink, useNavigate } from 'react-router-dom';

export const Callbackmodals = ({ closeCallbackModals, openCallbackSuccessMessage }) => {
  const navigate = useNavigate();
  const CALLBACK_API_KEY = 'https://campusbuy.onrender.com/requestcallback';
  const accessedToken = JSON.parse(localStorage.getItem('userData'));
  const productState = JSON.parse(localStorage.getItem('fullproduct'));
  const [fullname, setFullname] = useState('');
  const [mobile, setMobile] = useState('');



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
        closeCallbackModals();
        openCallbackSuccessMessage();
        console.log(response.data);
        
      } catch (error) {
        if (error.response && error.response.status === 403) {
          navigate('/signin');
        } else {
          alert('Connection error. Please refresh your network');
          console.error('Error sending your Callback:', error);
        }
      }
    }
  };

  return (
    <div className="container border">
      <form onSubmit={sendCallback} className="w-[100%] flex flex-col gap-3 py-3 ">
        <div className="flex justify-center items-center gap-3">
          <h3>Input your details</h3>
          <MdCancel onSubmit={closeCallbackModals} className="ml-auto w-[30px] h-[30px]" />
        </div>
        <div className="w-[100%]">
          <input
            name="fullname"
            onChange={handleNameChange}
            className="border border-gray-600 w-[100%] inline-block p-2"
            type="text"
            placeholder="Your Name"
          />
        </div>
        <div>
          <input
            name="mobile"
            onChange={handlePhoneChange}
            className="border border-gray-600 w-[100%] inline-block p-2"
            type="tel"
            placeholder="Your Phone number"
          />
        </div>
        <button type="submit" className="border-2 border-green-700 p-2 inline-block w-full m-2">
          Request Callback
        </button>
      </form>
    </div>
  );
};


// export const Messagemodals = ({ closeModals, openSuccessMessage }) => {
//   const navigate = useNavigate();
//   const [message, setMessage] = useState('');

//   const MESSAGE_API_KEY = 'https://campusbuy.onrender.com/createmessage';
//   const CALLBACK_API_KEY = 'https://campusbuy.onrender.com/requestcallback';


//   const accessedToken = JSON.parse(localStorage.getItem('userData'));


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
//   // Now, you can use axiosInstance for your requests with the token included in the headers

//   const productState = JSON.parse(localStorage.getItem('mainproduct'));


//   const handleMessage = (e)=>{
//     setMessage(e.target.value);
//   }
  
//     const sendMessage = async(e)=> {
//       e.preventDefault();
  
//       if (!accessedToken) {
//         setTimeout(() => {
//           navigate('/signin');
//         }, 3000);
//       } else {
//         try {
//           const formData = new FormData();
//           formData.append('message', message);
  
//           const response = await axiosInstance.post(`${MESSAGE_API_KEY}/${productState._id}`, formData);
//           closeModals();
//           openSuccessMessage();
//             console.log(response.data);
//         } catch (error){
//           if(error.response){
//             if (error.response.status === 403) {
//               navigate('/signin')
//               }else {
//           alert('Connection error. Please refresh your network');
//           console.error('Error sending your message:', error);
//         // Handle error as needed
//               }
//          }
//         }
//             }
  
//     }
  



//   return (
//     <div className="container border w-full p-4">
//       <form onSubmit={sendMessage}>
//         <div className="flex justify-center">
//           <label htmlFor="message">Type your message:</label>
//           <MdCancel onClick={closeModals} className="ml-auto w-[30px] h-[30px]" />
//         </div>
//         <textarea onChange={handleMessage} id="message" name="message" className="border border-gray-600 w-full p-4" />
//         <button  type="submit" className="border-2 border-green-700 p-2 inline-block w-full m-2">Send Message</button>
//       </form>
//     </div>
//   );
// };
export const Messagemodals = ({ closeModals, openSuccessMessage }) => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const ws = useRef(null);

  const MESSAGE_API_KEY = 'https://campusbuy.onrender.com/createmessage';
  const CALLBACK_API_KEY = 'https://campusbuy.onrender.com/requestcallback';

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

  const handleMessage = (e)=>{
    setMessage(e.target.value);
  }

  const sendMessage = async(e)=> {
    e.preventDefault();

    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('message', message);

        const response = await axiosInstance.post(`${MESSAGE_API_KEY}/${productState._id}`, formData);
        closeModals();
        openSuccessMessage();
        console.log(response.data);
        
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
          alert('Connection error. Please refresh your network');
          console.error('Error sending your message:', error);
              }
         }
        }
    }
  }

  return (
    <div className="container border w-full p-4">
      <form onSubmit={sendMessage}>
        <div className="flex justify-center">
          <label htmlFor="message">Type your message:</label>
          <MdCancel onClick={closeModals} className="ml-auto w-[30px] h-[30px]" />
        </div>
        <textarea onChange={handleMessage} id="message" name="message" className="border border-gray-600 w-full p-4" />
        <button type="submit" className="border-2 border-green-700 p-2 inline-block w-full m-2">Send Message</button>
      </form>
    </div>
  );
};

export const Trendingmessagemodals = ({ closeModals, openSuccessMessage }) => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');

  const MESSAGE_API_KEY = 'https://campusbuy.onrender.com/createmessage';


  const accessedToken = JSON.parse(localStorage.getItem('userData'));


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

  const productState = JSON.parse(localStorage.getItem('fullproduct'));


  const handleMessage = (e)=>{
    setMessage(e.target.value);
  }
  
    const sendMessage = async(e)=> {
      e.preventDefault();
  
      if (!accessedToken) {
        setTimeout(() => {
          navigate('/signin');
        }, 3000);
      } else {
        try {
          const formData = new FormData();
          formData.append('message', message);
  
          const response = await axiosInstance.post(`${MESSAGE_API_KEY}/${productState._id}`, formData);
          closeModals();
          openSuccessMessage();
            console.log(response.data);
        } catch (error){
          if(error.response){
            if (error.response.status === 403) {
              navigate('/signin')
              }else {
                alert('Connection error. Please refresh your network');
                console.error('Error sending your message:', error);
        // Handle error as needed
              }
         }
        }
            }
  
    }
  



  return (
    <div className="container border w-full p-4">
      <form onSubmit={sendMessage}>
        <div className="flex justify-center">
          <label htmlFor="message">Type your message:</label>
          <MdCancel onClick={closeModals} className="ml-auto w-[30px] h-[30px]" />
        </div>
        <textarea onChange={handleMessage} id="message" name="message" className="border border-gray-600 w-full p-4" />
        <button  type="submit" className="border-2 border-green-700 p-2 inline-block w-full m-2">Send Message</button>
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