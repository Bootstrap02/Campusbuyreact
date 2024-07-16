// import React, {useState} from 'react';
// import {Link, NavLink, useNavigate} from 'react-router-dom'
// import { Miniheader, Minifooter } from '../Components/Subheaders';
// import { useSelector } from 'react-redux'; 
// import axios from 'axios';


// export const Newconversationpage = ()=> {

//     const navigate = useNavigate();
//     const [message, setMessage] = useState([]);

// const senderChatStyle={
//   backgroundColor: '#F0FFF0',
//   color: 'black',
//   padding: '1rem',
//   textAlign: "left",
//   borderRadius: '10px',
  
// }
// const receiverChatStyle={
//   backgroundColor: '#FAB972',
//   color: 'black',
//   padding: '1rem',
//   textAlign: "right",
//    borderRadius: '10px'

// }



//     const conversationId = useSelector(state => state.conversationId.conversationId);
//     const Newmessage = JSON.parse(localStorage.getItem('newmessage'));
//     console.log(Newmessage)
//     console.log(conversationId)
  
//     const accessedToken =   JSON.parse(localStorage.getItem('userData'));
//     const UPDATE_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/updateconversation/${conversationId}`
//     const GET_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/getconversation/${conversationId}`

//     const axiosInstance = axios.create({
//       baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
//       headers: {
//         'Content-Type': 'application/json',
//         // Other default headers can be added here
//       },
//     });
    
//     // Function to set JWT token in the headers
//     const setAuthToken = (token) => {
//       if (token) {
//         axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//       } else {
//         delete axiosInstance.defaults.headers.common['Authorization'];
//       }
//     };
    
//     // Use this function to set the token when the user logs in or the token is available
//     if (accessedToken && accessedToken.accessToken){
//       setAuthToken(accessedToken.accessToken);
//     }
//     // Now, you can use axiosInstance for your requests with the token included in the headers

//     const handleMessage = (e)=>{
//       setMessage(e.target.value);
//     }
    
//       const sendMessage = async(e)=> {
//         e.preventDefault();
    
//         if (!accessedToken) {
//           setTimeout(() => {
//             navigate('/signin');
//           }, 3000);
//         } else {
//           try {
//             const formData = new FormData();
//             formData.append('message', message);
    
//             const response = await axiosInstance.put(UPDATE_CONVERSATION_API_KEY, formData);
//               console.log(response.data);
//               await  localStorage.setItem('newmessage', JSON.stringify(response.data));
//               await navigate(`/newconversationpage/${conversationId}`);
//           } catch (error){
//             if(error.response){
//               if (error.response.status === 403) {
//                 navigate('/signin')
//                 }else {
//             console.error('Error sending your message:', error);
//           // Handle error as needed
//                 }
//            }
//           }
//               }
    
//       }
//       if(Newmessage){
//       return(
//         <div className=' container flex flex-col justify-center items-center   text-white max-lg:py-[9rem]'>
//         <strong className='text-xl text-black mb-[2rem] max-lg:mb-[1rem] max-lg:text-lg'>Conversation between {Newmessage.conversation[0].sender} and {Newmessage.conversation[0].receiver}</strong>
//        <div className='container  border bg-slate-200'>
//     {Newmessage.conversation.map((Message)=> {
//     return(
//       <div style={{justifyContent: Message.sender === accessedToken.firstname? 'start' : 'end' }} className='w-[100%] flex text-sm   m-2' key={Message._id}>
//     <div style={Message.sender === accessedToken.firstname? senderChatStyle : receiverChatStyle}>{Message.message}</div>
//     </div>
//     )})}
//     <form onSubmit={sendMessage} className='text-black my-[5rem]' >
//     <div className='w-[100%] m-2 rounded-lg shadow-lg text-black'><input className='w-[100%] bg-[#f5f5f5] p-2 rounded-xl' placeholder='type here' onChange={handleMessage}/></div>
//       <button  type="submit" className="border-2 text-white  bg-green-700 p-2 inline-block w-full m-2"><strong>Send Message</strong></button>
//       </form>
//     </div>                
    
//     </div>
//     )
// }else{
//   return(
//     <div>  
//       <div className=' w-[100%] flex flex-col justify-center items-center max-lg:py-5'>
//     <div className='w-[98%]'><Miniheader/></div>
//     <strong className='text-xl text-black'>Conversation between{Newmessage.conversation[0].sender} and {Newmessage.conversation[0].receiver}</strong>
//     </div>
//     <p>There are no messages in this conversation</p>
//     <div className='w-[98%]'><Minifooter/></div>
//     </div>
//   )
// }
// }
import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Miniheader, Minifooter } from '../Components/Subheaders';
import { useSelector } from 'react-redux';
import axios from 'axios';

export const Newconversationpage = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState([]);
  const ws = useRef(null);

  const senderChatStyle = {
    backgroundColor: '#F0FFF0',
    color: 'black',
    padding: '1rem',
    textAlign: "left",
    borderRadius: '10px',
  };
  const receiverChatStyle = {
    backgroundColor: '#FAB972',
    color: 'black',
    padding: '1rem',
    textAlign: "right",
    borderRadius: '10px'
  };

  const conversationId = useSelector(state => state.conversationId.conversationId);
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
      const parsedMessage = JSON.parse(message.data);
      if (parsedMessage.type === 'new_message' && parsedMessage.data.conversationId === conversationId) {
        setConversation(prev => [...prev, parsedMessage.data]);
      }
    };

    ws.current.onclose = () => {
      console.log('WebSocket Client Disconnected');
    };

    return () => {
      ws.current.close();
    };
  }, [conversationId]);

  useEffect(() => {
    const getConversation = async () => {
      try {
        const response = await axiosInstance.get(`https://campusbuy.onrender.com/getconversation/${conversationId}`);
        setConversation(response.data.conversation);
      } catch (error) {
        console.error('Error fetching conversation:', error);
      }
    };

    getConversation();
  }, [conversationId]);

  const handleMessage = (e) => {
    setMessage(e.target.value);
  }

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('message', message);

        const response = await axiosInstance.put(`https://campusbuy.onrender.com/updateconversation/${conversationId}`, formData);
        console.log(response.data);
        
        // Send message through WebSocket
        ws.current.send(JSON.stringify({
          type: 'new_message',
          data: response.data
        }));

        setMessage('');
      } catch (error){
        if(error.response){
          if (error.response.status === 403) {
            navigate('/signin')
          } else {
            console.error('Error sending your message:', error);
          }
        }
      }
    }
  }

  return (
    <div className='container flex flex-col justify-center items-center text-white max-lg:py-[9rem]'>
      <strong className='text-xl text-black mb-[2rem] max-lg:mb-[1rem] max-lg:text-lg'>Conversation</strong>
      <div className='container border bg-slate-200'>
        {conversation.map((Message) => {
          return (
            <div style={{ justifyContent: Message.sender === accessedToken.firstname ? 'start' : 'end' }} className='w-[100%] flex text-sm m-2' key={Message._id}>
              <div style={Message.sender === accessedToken.firstname ? senderChatStyle : receiverChatStyle}>{Message.message}</div>
            </div>
          );
        })}
        <form onSubmit={sendMessage} className='text-black my-[5rem]'>
          <div className='w-[100%] m-2 rounded-lg shadow-lg text-black'>
            <input className='w-[100%] bg-[#f5f5f5] p-2 rounded-xl' placeholder='type here' value={message} onChange={handleMessage} />
          </div>
          <button type="submit" className="border-2 text-white bg-green-700 p-2 inline-block w-full m-2"><strong>Send Message</strong></button>
        </form>
      </div>
    </div>
  );
};
