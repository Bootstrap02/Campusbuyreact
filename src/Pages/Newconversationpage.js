import React, {useState} from 'react';
import {Link, NavLink, useNavigate} from 'react-router-dom'
import { Miniheader, Minifooter } from '../Components/Subheaders';
import { useSelector } from 'react-redux'; 
import axios from 'axios';


export const Newconversationpage = ()=> {

    const navigate = useNavigate();
    const [message, setMessage] = useState([]);

const senderChatStyle={
  backgroundColor: '#006E04',
  color: 'white',
  padding: '1rem',
  marginRight: 'auto',
  width: '100%',
  paddingRight: '1rem'

}
const receiverChatStyle={
  backgroundColor: '#FFD700',
  color: 'white',
  padding: '1rem',
  marginLeft: 'auto',
  width: '100%',
  paddingLeft: '1rem'
}



    const conversationId = useSelector(state => state.conversationId.conversationId);
    const Newmessage = JSON.parse(localStorage.getItem('newmessage'));
    console.log(Newmessage)
    console.log(conversationId)
  
    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
    const UPDATE_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/updateconversation/${conversationId}`
    const GET_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/getconversation/${conversationId}`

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
    
            const response = await axiosInstance.put(UPDATE_CONVERSATION_API_KEY, formData);
              console.log(response.data);
              await  localStorage.setItem('newmessage', JSON.stringify(response.data));
              await navigate(`/newconversationpage/${conversationId}`);
          } catch (error){
            if(error.response){
              if (error.response.status === 403) {
                navigate('/signin')
                }else {
            console.error('Error sending your message:', error);
          // Handle error as needed
                }
           }
          }
              }
    
      }
      if(Newmessage){
      return(
        <div className=' w-[100%] flex flex-col justify-center items-center  text-white max-lg:py-5'>
        <div className='w-[98%]'><Miniheader/></div>
        <strong className='text-xl text-black'>Conversation between {Newmessage.conversation[0].sender} and {Newmessage.conversation[0].receiver}</strong>
       <div>
    {Newmessage.conversation.map((Message)=> {
    return(
      <div className='container my-4 p-2' key={Message._id}>
    <div style={Message.sender === accessedToken.firstname? senderChatStyle : receiverChatStyle}>{Message.message}</div>
    </div>
    )})}
    <form onSubmit={sendMessage} className='text-black' >
      <input placeholder='type here' onChange={handleMessage}/>
      <button  type="submit" className="border-2 border-green-700 p-2 inline-block w-full m-2">Send Message</button>
      </form>
    </div>                
        <div className='w-[98%]'><Minifooter/></div>
    
    </div>
    )
}else{
  return(
    <div>  
      <div className=' w-[100%] flex flex-col justify-center items-center max-lg:py-5'>
    <div className='w-[98%]'><Miniheader/></div>
    <strong className='text-xl text-black'>Conversation between{Newmessage.conversation[0].sender} and {Newmessage.conversation[0].receiver}</strong>
    </div>
    <p>There are no messages in this conversation</p>
    <div className='w-[98%]'><Minifooter/></div>
    </div>
  )
}
}