import React, {useState, useEffect} from 'react';
import {Link, NavLink, useNavigate} from 'react-router-dom'
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';
import Avatarsample from '../../assets/Avatarsample.jpg';
import { IoMdCloudDone } from "react-icons/io";
import { Referrals } from '../../Modals/Pages/Referrals';
// import { Mediumadlink1, Mediumadlink2, Mediumadlink3, Adlink1, Adlink2, Adlink3 } from '../Modals/Adslinks.js';



export const Yourreferrals= ()=> {
    const navigate = useNavigate();
    const [modal, setModal]= useState(false);
    const [successMessage, setSuccessMessage]= useState(false);
    const [failedMessage, setFailedMessage]= useState(false);
    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
    const referrals = JSON.parse(localStorage.getItem('referrals'));
    const avatar = {
      borderRadius: '50%',
      border: "3px solid #5D1523",
      width: "10%",
    };

    const modals = {
      position: 'fixed',
      top: '30%',
      right: '30%',
      zIndex: '4000',
      width: '50%,'
    }

  const openModal=()=>{
    setModal(true)
  }
  const closeModal=()=>{
    setModal(false)
  }
  const openSuccessMessage=()=>{
    setSuccessMessage(true)
  }
  const closeSuccessMessage=()=>{
    setSuccessMessage(false)
  }
  const openFailedMessage=()=>{
    setFailedMessage(true)
  }
  const closeFailedMessage=()=>{
    setFailedMessage(false)
  }
    // Helper function to format the date to "Month Year"
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};
const groupReferralsByMonth = (referrals) => {
  return referrals.reduce((acc, user) => {
    const date = new Date(user.createdAt);
    const monthYear = formatDate(user.createdAt);
    if (!acc[monthYear]) {
      acc[monthYear] = [];
    }
    acc[monthYear].push(user);
    return acc;
  }, {});
};

const groupedReferrals = groupReferralsByMonth(referrals.users);


    

return (
  <div className='w-[100%]'>
    <Header className='mb-[2rem] bg-black'/>
    <div className='w-[100%] bg-black p-4'>
      <div className='my-[6rem] max-lg:m-[3rem] text-white'>
        <div className='text-2xl text-center mb-6'>
          <p><strong>Your Referrals</strong></p>
        </div>
        <div className='flex justify-center gap-2'>
          <NavLink to='/'>Home ||</NavLink>
          <NavLink to='/about'>Referrals</NavLink>
        </div>
      </div>
    </div>

    <div className='container text-white bg-black'>
      <div className='container'>
        <button onClick={openModal} className='p-2 rounded-md ml-auto bg-gray-500 border '>Request Payment</button>
        {Object.keys(groupedReferrals).map((monthYear, idx) => (
          <div key={idx}>
            {/* Monthly Bar */}
            <div className='bg-[#FEBD69] flex  justify-between items-center text-center p-2 border text-black'>
              <strong>{monthYear}</strong>
              <strong>{referrals.length} Users</strong>
            </div>
            
            <div className='flex flex-wrap justify-center items-center gap-2'>
            {groupedReferrals[monthYear].map((user) => (
              <ul key={user._id} style={{borderBottom: '2px solid black', marginBottom: '5px'}}>
                <li style={{borderBottom: "1px solid white"}} className='flex gap-1 m-4 items-center w-[45%] '>
                  {/* Display only the date part of createdAt */}
                  {new Date(user.createdAt).toLocaleDateString()}
                  <img src={user.image && user.image.length > 0 ? user.image[0] : Avatarsample} alt="Avatar" style={avatar} />
                  <div className='flex gap-2'>
                    {user.firstname} {user.lastname}
                  </div>
                </li>
              </ul>
            ))}
              </div>
          </div>
        ))}
      </div>
    </div>
    {modal && <div style={modals}><Referrals closeModal={closeModal} openSuccessMessage={openSuccessMessage} openFailedMessage={openFailedMessage}/></div>}
    <div><Footer/></div>
  </div>
);
}



//     const [activeAdslink1, setActiveAdslink1] = useState(null);

// const closeAdslink1 = () => {
//     setActiveAdslink1(false);
// };

// const adslink1Array = ['link1', 'link2', 'link3'];
// const getRandomAdlink1 = () => adslink1Array[Math.floor(Math.random() * adslink1Array.length)];const selectAdslink1 = Math.floor(Math.random() * 3); 
// useEffect(() => {
//     const displayRandomAdlink1 = () => {
//       const randomAdlink1 = getRandomAdlink1();
//       setActiveAdslink1(randomAdlink1);
//     };

//     // Display a random tip 10 seconds after the page mounts
//     const displayAdlink1Timeout = setTimeout(() => {
//       displayRandomAdlink1();
//     }, 10000);

//     // Change the tip every 90 seconds
//     const changeAdlink1Interval = setInterval(() => {
//       displayRandomAdlink1();
//     }, 600000);

//     // Clear the interval when the component unmounts
//     return () => {
//       clearTimeout(displayAdlink1Timeout);
//       clearInterval(changeAdlink1Interval);
//     };
//   }, []); // Empty dependency array ensures that this effect runs only once on mount

// let adlink1Component = null;

//   if (activeAdslink1 === 'link1') {
//     adlink1Component = <Adlink1 closeAdslink={closeAdslink1} />;
//   } else if (activeAdslink1 === 'link2') {
//     adlink1Component = <Adlink2 closeAdslink={closeAdslink1} />;
//   } else if (activeAdslink1 === 'link3') {
//     adlink1Component = <Adlink3 closeAdslink={closeAdslink1} />;
//   }
//     const [activeAdslinkmedium, setActiveAdslinkmedium] = useState(null);

//     const closeAdslinkmedium = () => {
//         setActiveAdslinkmedium(false);
//     };
    
//     const adslinkmediumArray = ['Studyabroad', 'Auctionedgoods', 'Boostsales'];
//     const getRandomAdlinkmedium = () => adslinkmediumArray[Math.floor(Math.random() * adslinkmediumArray.length)];const selectAdslinkmedium = Math.floor(Math.random() * 3); 
//     useEffect(() => {
//         const displayRandomAdlinkmedium = () => {
//           const randomAdlinkmedium = getRandomAdlinkmedium();
//           setActiveAdslinkmedium(randomAdlinkmedium);
//         };
    
//         // Display a random tip 30 seconds after the page mounts
//         const displayAdlinkmediumTimeout = setTimeout(() => {
//           displayRandomAdlinkmedium();
//         }, 30000);
    
//         // Change the tip every 90 seconds
//         const changeAdlinkmediumInterval = setInterval(() => {
//           displayRandomAdlinkmedium();
//         }, 90000);
    
//         // Clear the interval when the component unmounts
//         return () => {
//           clearTimeout(displayAdlinkmediumTimeout);
//           clearInterval(changeAdlinkmediumInterval);
//         };
//       }, []); // Empty dependency array ensures that this effect runs only once on mount
    
//     let adlinkmediumComponent = null;
    
//       if (activeAdslinkmedium === 'Studyabroad') {
//         adlinkmediumComponent = <Mediumadlink1 closeAdslink={closeAdslinkmedium} />;
//       } else if (activeAdslinkmedium === 'Auctionedgoods') {
//         adlinkmediumComponent = <Mediumadlink2 closeAdslink={closeAdslinkmedium} />;
//       } else if (activeAdslinkmedium === 'Boostsales') {
//         adlinkmediumComponent = <Mediumadlink3 closeAdslink={closeAdslinkmedium} />;
//       }

// return(
//     <div className=' w-[100%] '>
//         <Header className='mb-[2rem] bg-black'/>
//         {/* <div style={{zIndex:"7000"}} className='w-[70%] all-round-adslinksmedium max-lg:hidden rounded-lg'>
//   {adlinkmediumComponent}
// </div>
// <div style={{zIndex:"7000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinksmedium  rounded-lg'>
//   {adlinkmediumComponent}
// </div>
// <div style={{zIndex:"5000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinks1 rounded-lg'>
//   {adlink1Component}
// </div>
// <div style={{zIndex:"5000"}} className='w-[70%] all-round-adslinks1 max-lg:hidden rounded-lg'>
//   {adlink1Component}
// </div> */}
//       <div className='w-[100%] bg-black p-4'>
// <div className='my-[6rem] max-lg:m-[3rem]  text-white '>
// <div className=' text-2xl text-center mb-6'> <p><strong> Your Referrals</strong></p></div>
// <div className=' flex justify-center gap-2'><NavLink to='/'>Home ||</NavLink> <NavLink to='/about'>Referrals</NavLink></div>
// </div>
// </div>
//    <div className=' w-[100%] text-white bg-black'>
//     <div className='w-[100%]'>
//     {referrals.map((user)=>{
//       return(
//         <div key={user._id}>
//           <div className='m-2 bg-[#FFD700] border border-white '>{Monthly Date deamrkation}
//        <ul style={{borderBottom: '2px solid black', marginBottom:'5px'}} >
//     <li className='flex gap-1 justify-center items-center w-[100%]'>
//       {user.createdAt}
//     <img src={user.image && user.image.length > 0 ? user.image[0] : Avatarsample} alt="Avatar" style={avatar} />
//     <div className='flex  gap-2'>
//         {user.firstname} {user.lastname}
//       </div>
      
//       </li>
//     </ul>
//     </div>
//       )
//     })}
   
//     </div>
//    </div>
//     <div><Footer/></div>

// </div>
// )