import React, { useState, useEffect } from 'react';
import { Mystorecard } from '../../Components/Productcards';
import axios from'axios';
import { Productcard } from '../../Components/Productcards';
import { Mobilemystorecard } from '../../Components/Productcards';

const Mystore = () => {

  const backgroundImageStyle = {
    backgroundImage: `url('https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "8rem",
    color: "white",
  };
  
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
const YOUR_PRODUCT_API_KEY = 'https://campusbuy.onrender.com/getyourproduct'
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
    const getYourproduct = async() => {
    const response = await axiosInstance.get(YOUR_PRODUCT_API_KEY)
    console.log(response.data);
    }
  },[])


  return (
    <div>
      <div className='max-lg:hidden  container'>
      <div className='text-2xl text-bold my-4 text-center trending-products '>
        <strong>Seller's Store</strong>
      </div>
      <div className='text-2xl text-bold my-4 text-center '>
        <strong>All Products in {storedUserData.firstname}'s Store</strong>
      </div>
      {/* <div className='flex justify-between m-2 px-2 py-4  max-lg:m-0 max-lg:p-0' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <div className='flex gap-3'>
          <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAllToggle} />
          <button>Mark all</button>
        </div>
        <button className='p-2 m-2 btn-danger rounded-md border'>Delete</button>
      </div> */}
      <div className='flex flex-col gap-3 m-2 px-2 py-4 w-[100%]'>
        <Mystorecard  />
      </div>

      <div className='container mt-6'>
         <div className='w-[100%] my-4 text-4xl text-center max-lg:m-0 max-lg:text-xl  trending-products'>
         <h2>Other products you might like</h2>
       </div>
       <div className='flex-wrap flex justify-center'> <Productcard/></div>
            </div>
      </div>

      <div className='hidden max-lg:block'>
      <div style={backgroundImageStyle}className='text-2xl text-bold my-4 text-center trending-products '>
      <strong>Seller's Store</strong>
      </div>
      <div className='text-2xl text-bold my-4 text-center '>
        <strong>All Products in {storedUserData.firstname}'s Store</strong>
      </div>
      {/* <div className='flex justify-between m-2  py-4  ' style={{ borderBottom: '1px solid #C0C9BB' }}>
        <div className='flex gap-3'>
          <input type="checkbox" checked={isCheckedAll} onChange={handleMarkAllToggle} />
          <button>Mark all</button>
        </div>
        <button className='p-2 m-2 btn-danger rounded-md border'>Delete</button>
      </div> */}
      <div className='flex flex-col gap-3   '>
        <Mobilemystorecard  />
      </div>

      </div>
    </div>
  );
}

export default Mystore;
