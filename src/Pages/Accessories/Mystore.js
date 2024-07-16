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
  const storedUserData = JSON.parse(localStorage.getItem('userData')); 

  return (
    <div>
      <div className='max-lg:hidden  w-[100%]'>
      <div className='text-2xl text-bold my-4 text-center trending-products '>
        <strong>Seller's Store</strong>
      </div>
      <div className='text-2xl text-bold my-4 text-center '>
        <strong>All Products in {storedUserData.firstname}'s Store</strong>
      </div>
      
      <div className='flex flex-wrap justify-between items-center w-[100%]'>
        <Mystorecard  />
      </div>
      </div>
      
      <div className='hidden max-lg:block'>
      <div style={backgroundImageStyle} className='text-2xl text-bold my-4 text-center trending-products '>
      <strong>Seller's Store</strong>
      </div>
      <div className='text-2xl text-bold my-4 text-center '>
        <strong>All Products in {storedUserData.firstname}'s Store</strong>
      </div>
      
      <div className='flex flex-col gap-3   '>
        <Mobilemystorecard  />
      </div>

      </div>
    </div>
  );
}

export default Mystore;
