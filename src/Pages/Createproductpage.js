import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom'; 
import {Minifooter} from '../Components/Subheaders';
import {Firstheader} from '../Components/Subheaders';
import { Productdropdowns, Checkout, Viewproduct } from '../Components/Sellsomething/Productsdetails';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';

export const Createproductpage = () => {

  const [activeTip, setActiveTip] = useState(null);

const closeTips = () => {
    setActiveTip(false);
};

const tipsArray = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomTip = () => tipsArray[Math.floor(Math.random() * tipsArray.length)];const selectTips = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomTip = () => {
      const randomTip = getRandomTip();
      setActiveTip(randomTip);
    };

    // Display a random tip 30 seconds after the page mounts
    const displayTipTimeout = setTimeout(() => {
      displayRandomTip();
    }, 30000);

    // Change the tip every 10 minutes
    const changeTipInterval = setInterval(() => {
      displayRandomTip();
    }, 600000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayTipTimeout);
      clearInterval(changeTipInterval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let tipComponent = null;

  if (activeTip === 'Pricetips') {
    tipComponent = <Pricetips closeTips={closeTips} />;
  } else if (activeTip === 'Purchasetips') {
    tipComponent = <Purchasetips closeTips={closeTips} />;
  } else if (activeTip === 'Bulkgoodstips') {
    tipComponent = <Bulkgoodstips closeTips={closeTips} />;
  }
  
    return (
      <div className="w-[100%]  flex flex-col justify-center">
        <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
 <div className='w-[100%] max-lg:hidden'>

        <div className='flex justify-between items-center p-2'>
        <div className='flex  items-center max-lg:flex-col'>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-xl'>Campusify</strong></h2>
        </div>
        <div className='text-black mt-3 '><Firstheader/></div>

        <div className='underline text-blue-500'><Link  to='/faqs'>Help</Link></div>
          </div>

          <div className="p-3   w-[100%] items-center text-xl text-black my-3 shadow-lg shadow-gray-700 ">
              <strong>Input product details below</strong> 
            </div>

            <div className='w-[100%] bg-white border-2  border-[#FFD700]'><Productdropdowns /></div>
        </div>
        <div className='hidden max-lg:block'>
          <div className='my-2'>
          <div className='flex justify-between items-center p-2'>
        <div className='flex  items-center max-lg:flex-col'>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={45} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-lg'>Campusify</strong></h2>
        </div>
        <div className='text-black mt-3 '><Firstheader/></div>

        <div className='underline text-blue-500'><Link  to='/faqs'>Help</Link></div>
          </div>
          
          <div className="p-3   w-[100%] items-center text-lg text-black my-3 shadow-lg shadow-gray-700 ">
              <strong>Input product details below</strong> 
            </div>

            <div className='w-[100%] bg-white border-2  border-[#FFD700]'><Productdropdowns /></div>
          </div>
          <div><Minifooter/></div>
          </div>
        </div>
    );
  
};



export const Uploadproductimage = () => {

const [activeTip, setActiveTip] = useState(null);
  
const closeTips = () => {
    setActiveTip(false);
};

const tipsArray = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomTip = () => tipsArray[Math.floor(Math.random() * tipsArray.length)];const selectTips = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomTip = () => {
      const randomTip = getRandomTip();
      setActiveTip(randomTip);
    };

    // Display a random tip 30 seconds after the page mounts
    const displayTipTimeout = setTimeout(() => {
      displayRandomTip();
    }, 30000);

    // Change the tip every 10 minutes
    const changeTipInterval = setInterval(() => {
      displayRandomTip();
    }, 600000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayTipTimeout);
      clearInterval(changeTipInterval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let tipComponent = null;

  if (activeTip === 'Pricetips') {
    tipComponent = <Pricetips closeTips={closeTips} />;
  } else if (activeTip === 'Purchasetips') {
    tipComponent = <Purchasetips closeTips={closeTips} />;
  } else if (activeTip === 'Bulkgoodstips') {
    tipComponent = <Bulkgoodstips closeTips={closeTips} />;
  }


  return (
    <div className="w-[100%]  flex flex-col justify-center">
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
     {tipComponent}
   </div>
    <div className='w-[100%] max-lg:hidden'>
   
           <div className='flex justify-between items-center p-2'>
           <div className='flex  items-center max-lg:flex-col'>
             <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
          <h2><strong className='text-[#363D94] text-xl'>Campusify</strong></h2>
           </div>
           <div className='text-black mt-3 '><Firstheader/></div>
   
           <div className='underline text-blue-500'><Link  to='/faqs'>Help</Link></div>
             </div>
   
             <div className="p-3   w-[100%] items-center text-xl text-black my-3 shadow-lg shadow-gray-700 ">
                 <strong>Add Images to your product</strong> 
               </div>
   
               <div className='w-[100%] bg-white border-2  border-[#FFD700]'><Checkout /></div>
           </div>
           <div className='my-2'>
             <div className='hidden max-lg:block'>
             <div className='flex justify-between items-center p-2'>
           <div className='flex  items-center max-lg:flex-col'>
             <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={45} alt='logo'/></NavLink>
          <h2><strong className='text-[#363D94] text-lg'>Campusify</strong></h2>
           </div>
   
           <div className='underline text-blue-500'><Link  to='/faqs'>Help</Link></div>
             </div>
   
               <div className="p-1 flex justify-between  w-[100%] items-center text-blak my-3 shadow-lg shadow-gray-700 ">
                 <strong className='text-[10px]'>Add Images to your product</strong>
               </div>
   
               <div className='w-[100%] bg-white border-2  border-[#FFD700]'><Checkout /></div>
               <div><Minifooter/></div>
               </div>
             </div>
         </div>
  );

}