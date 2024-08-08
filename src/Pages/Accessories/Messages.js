// import React, { useState, useEffect } from 'react';
// import { Conversations } from '../../Components/Productcards';
// import axios from'axios';
// import { MdAccountCircle } from "react-icons/md";
// import { Newconversationpage } from '../Newconversationpage';
// import PerfectScrollbar from 'react-perfect-scrollbar';
// import 'react-perfect-scrollbar/dist/css/styles.css';


// const Messages = () => {
// const storedUserData = JSON.parse(localStorage.getItem('userData')); 
// const messageNotice = JSON.parse(localStorage.getItem('messagenotice'));
// const conversation = JSON.parse(localStorage.getItem('conversationscard'));
// const CONVERSATIONS_API_KEY = 'https://campusbuy.onrender.com/getconversations';
// const [chatRoom, setChatRoom] = useState(conversation[0]);


// const avatar= {
//   borderRadius: '50%',
//   border: "3px solid #5D1523",
//   width: "35%",
// }
// const axiosInstance = axios.create({
//   baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
//   headers: {
//     'Content-Type': 'application/json',
//     // Other default headers can be added here
//   },
// });

// // Function to set JWT token in the headers
// const setAuthToken = (token) => {
//   if (token) {
//     axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//   } else {
//     delete axiosInstance.defaults.headers.common['Authorization'];
//   }
// };

// // Use this function to set the token when the user logs in or the token is available
// if (storedUserData && storedUserData.accessToken){
//   setAuthToken(storedUserData.accessToken);
// }
// // Now, you can use axiosInstance for your requests with the token included in the headers

//   return (
//     <div>
//       <div className='max-lg:hidden  w-[100%]'>
//       <div className='text-2xl text-bold my-4  '>
//       <div className='flex justify-between items-center w-[60%]'><strong className='text-[#FEBD69] text-lg'>All Messages{`(${messageNotice})`}</strong>
//       <div className="flex justify-center items-center relative">
//   {storedUserData && storedUserData.image && storedUserData.image[0] ? (
//     <div className='flex justify-center gap-4 items-center text-sm'>
//       <img src={storedUserData.image[0]} alt="Avatar" style={avatar} />
//           <strong >{storedUserData.firstname}</strong>
// </div>
//   ) : (
//     <div className='flex gap-4 items-center justify-center'>
//       <MdAccountCircle className="w-[100%] text-[3.5rem] text-[#FEBD69]" />
//           <strong className='text-black text-sm'>{storedUserData.firstname}</strong>
// </div>
//   )}
// </div>
//       </div>
//       </div>
//       {/* <div className='w-[100%] flex'>
//       <div style={{ height: '250px' }} className='flex flex-col gap-1  py-2 w-[40%]'>
//         <PerfectScrollbar>
//         <Conversations setChatRoom={setChatRoom} />
//         </PerfectScrollbar>
//       </div>
//       <div style={{ height: '250px' }} className='w-[60%]'>
//         <PerfectScrollbar>
//         {chatRoom ? <div><Newconversationpage chatRoom={chatRoom} setChatRoom={setChatRoom}/></div>: null}
//         </PerfectScrollbar>
//       </div>
//       </div> */}
//       <div className='w-[100%] flex'>
//   <div style={{ height: 'calc(100vh - 150px)' }} className='flex flex-col gap-1 py-2 w-[40%]'>
//     <PerfectScrollbar>
//       <Conversations setChatRoom={setChatRoom} />
//     </PerfectScrollbar>
//   </div>
//   <div style={{ height: 'calc(100vh - 150px)' }} className='w-[60%]'>
//     <PerfectScrollbar>
//       {chatRoom ? <div><Newconversationpage chatRoom={chatRoom} setChatRoom={setChatRoom} /></div> : null}
//     </PerfectScrollbar>
//   </div>
// </div>
      
//       </div>

//       {/* <div className='hidden max-lg:block'>
//       <div className='text-2xl text-bold my-4  '>
//         <h1>Messages</h1>
//       </div>
//       <div className=" text-lg flex  bg-black text-white shadow-sm my-2 p-3 justify-between items-center">
//             <div><strong>Inbox</strong></div> <div><strong>Date</strong></div>
//           </div>
      
//      <div className='flex flex-col gap-3   '>
//         <Conversations  />
//       </div> 

//       </div> */}
//     </div>
//   );
// }

// export default Messages;
import React, { useState, useEffect } from 'react';
import { Conversations } from '../../Components/Productcards';
import axios from 'axios';
import { MdAccountCircle } from "react-icons/md";
import { Newconversationpage } from '../Newconversationpage';

const Messages = () => {
  const storedUserData = JSON.parse(localStorage.getItem('userData')); 
  const messageNotice = JSON.parse(localStorage.getItem('messagenotice'));
  const conversation = JSON.parse(localStorage.getItem('conversationscard'));
  const CONVERSATIONS_API_KEY = 'https://campusbuy.onrender.com/getconversations';
  const [chatRoom, setChatRoom] = useState(conversation[0]);

  const avatar= {
    borderRadius: '50%',
    border: "3px solid #5D1523",
    width: "35%",
  }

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

  if (storedUserData && storedUserData.accessToken){
    setAuthToken(storedUserData.accessToken);
  }

  return (
    <div className="max-lg:hidden w-[100%]">
      <div className="text-2xl font-bold my-4">
        <div className="flex justify-between items-center w-[60%]">
          <strong className="text-[#FEBD69] text-lg">All Messages{`(${messageNotice})`}</strong>
          <div className="flex justify-center items-center relative">
            {storedUserData && storedUserData.image && storedUserData.image[0] ? (
              <div className="flex justify-center gap-4 items-center text-sm">
                <img src={storedUserData.image[0]} alt="Avatar" style={avatar} />
                <strong>{storedUserData.firstname}</strong>
              </div>
            ) : (
              <div className="flex gap-4 items-center justify-center">
                <MdAccountCircle className="w-[100%] text-[3.5rem] text-[#FEBD69]" />
                <strong className="text-black text-sm">{storedUserData.firstname}</strong>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="w-[100%] flex">
        <div style={{ height: '400px', overflowY: 'auto' }} className="flex flex-col gap-1 py-2 w-[40%]">
          <Conversations setChatRoom={setChatRoom} />
        </div>
        <div style={{ height: '400px',  }} className="w-[60%]">
          {chatRoom ? <Newconversationpage chatRoom={chatRoom} setChatRoom={setChatRoom} /> : null}
        </div>
      </div>
    </div>
  );
}

export default Messages;
