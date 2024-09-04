import React, { useState, useEffect } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import axios from 'axios';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Buttonloader } from '../Modals/Loaders';
// import { Mediumadlink1, Mediumadlink2, Mediumadlink3, Adlink1, Adlink2, Adlink3 } from '../Modals/Adslinks.js';

const Contact = () => {
  const navigate = useNavigate();
  const [signin, setSignin] = useState(false);
  const [sendMessageModals, setSendMessageModals] = useState(false);
  const [sendMessageErrorModals, setSendMessageErrorModals] = useState(false);
  const [loading, setLoading] = useState(false); // Add loading state
  const [buttonLoading, setButtonLoading] = useState(false); // Add button loading state
  const SEND_MESSAGE_API_KEY = 'https://campusbuy.onrender.com/contactus';

  const openLoading = () => {
    setLoading(true);
  };
  const closeLoading = () => {
    setLoading(false);
  };

  const openSignin = () => {
    setSignin(true);
  };
  const closeSignin = () => {
    setSignin(false);
  };

  const openSendMessageModal = () => {
    setSendMessageModals(true);
  };
  const closeSendMessageModal = () => {
    setSendMessageModals(false);
  };
  const openSendMessageErrorModal = () => {
    setSendMessageErrorModals(true);
  };
  const closeSendMessageErrorModal = () => {
    setSendMessageErrorModals(false);
  };

  const storedUserData = JSON.parse(localStorage.getItem('userData')); 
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


//   const [activeAdslink1, setActiveAdslink1] = useState(null);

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

  const sendMessage = async (e) => {
    e.preventDefault();
    try {
      openLoading(); // Set loading to true when starting the request
      setButtonLoading(true); // Set button loading to true when starting the request

      // Check if any required field is empty
      const requiredFields = ['name', 'email', 'message'];
      const formData = new FormData(e.target);
      let hasEmptyField = false;
  
      requiredFields.forEach((field) => {
        if (!formData.get(field)) {
          hasEmptyField = true;
          return;
        }
      });
  
      if (hasEmptyField) {
        // Display an alert for empty required fields
        alert('Please fill in all required fields.');
        return;
      }
  
      // If no empty required fields, proceed with API call
      const userData = {};
      formData.forEach((value, key) => {
        userData[key] = value;
      });
      if (storedUserData && storedUserData.accessToken){
        const response = await axiosInstance.post(SEND_MESSAGE_API_KEY, userData);
        if (response.data) {
          openSendMessageModal();
          e.target.reset();
    
          setTimeout(() => {
            closeSendMessageModal();
          }, 3000);
        } 
      }else{
        await openSignin();
        setTimeout(() => {
          navigate('/signin')
          closeSignin();
        }, 3000);
      }
      
    } catch (error) {
      if (error.response) {
        if (error.response.status === 400) {
          openSendMessageErrorModal(true);
          setTimeout(() => {
            closeSendMessageErrorModal();
          }, 3000);
        } else {
          alert('Connection error. Please refresh your network');
        }
      } else {
        alert('Connection error. Please refresh your network');
        console.error('Error creating Account:', error);
      }
    } finally {
      closeLoading(); // Set loading to false after the request (whether success or failure)
      setButtonLoading(false); // Set button loading to false after the request (whether success or failure)
    }
  };

  return (
    <div className='w-[100] bg-black'>
      <Header className='mb-[2rem] bg-[#171717]'/>
      <div className='w-[100%] bg-[#171717] p-4'>
        <div className='my-[2rem] py-[2rem] text-white '>
          <div className=' text-2xl text-center mb-6'> <p><strong>Contact</strong></p></div>
          <div className=' flex justify-center gap-2'>
            <NavLink to='/'>Home ||</NavLink> 
            <NavLink to='/contact'>Contact</NavLink>
          </div>
        </div>
        
      </div>
      <div className='max-lg:hidden'>
      {/* <div style={{zIndex:"7000"}} className='w-[70%] all-round-adslinksmedium max-lg:hidden rounded-lg'>
  {adlinkmediumComponent}
</div>
<div style={{zIndex:"5000"}} className='w-[70%] all-round-adslinks1 max-lg:hidden rounded-lg'>
  {adlink1Component}
</div> */}

      <div className='bg-black p-4 flex justify-between'>
        <form onSubmit={sendMessage} className='p-1  w-[30%] flex flex-col gap-[1.5rem] mt-[1rem]'>
          <div className='flex flex-col gap-1 text-[12px]'>
            <input type='text' name='firstname' className='p-2 rounded-[4px] contact-border' required placeholder='Your Name'/>
          </div>
          <div className='flex flex-col gap-1 text-[12px]'>
            <input type='text' name='email' className='p-2 rounded-[4px] contact-border' required placeholder='Email Address'/>
          </div>
          <div className='flex flex-col gap-1 text-[12px]'>
            <textarea name='message' className='p-2 w-[100%] rounded-[6px] contact-border' required placeholder='Please enter your message'/>
          </div>
          <button type="submit" className='p-2 inline-block w-full rounded-[6px] mt-2 bg-black contact-button text-[#FFB04A]'>
            {buttonLoading ? (
              <div>
                <Buttonloader/>
              </div>
            ) : (
              'Submit'
            )}
          </button>
        </form>
        <div>
          <div className='flex items-center justify-between w-[60%] m-4'>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455019/Isioma_project/work/facebook_egls0e.png' alt='facebook' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455239/Isioma_project/work/twitter_njn3rw.png' alt='twitter' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455238/Isioma_project/work/linkedin_zxht6a.png' alt='linkedIn' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455238/Isioma_project/work/instagram_gt63ic.png' alt='instagram' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455241/Isioma_project/work/wow_s7fgmt.png' alt='anything' width={20}/>
            </Link>
          </div>
          <div>
            <div className=' flex flex-col gap-6'>
              <p className='text-sm text-white'>37b Aku street, Inside Red gate, Abule-ado, Satellite-town, Lagos, Nigeria. </p>
              <p className='text-sm text-white'>+2348164910957, +2347042380116, +2349069412463, +2348188317279</p>
              <p className='text-sm text-white'>campusify2@gmail.com.com, louisjoseph131@gmail.com, udegbueconfidence@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <div className='flex gap-4 items-center justify-center mt-4'>
        <div>
          <Link to='/'><img className='border border-[#FFD700] rounded-[50%]' src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={40} alt='logo'/></Link>
        </div>
        <div>
          <NavLink to='/about'><span className='text-white'>About</span></NavLink>
        </div>
        |
        <div>
          <NavLink to='/contact'><span className='text-white'>Contact</span></NavLink>
        </div>
        <div className='flex p-4 m-4 w-[60%] gap-2 items-center justify-center'>
          <div className=''>
            <div className='footer-top-data d-flex align-items-center justify-content-center'>
              <p className='text-white'>Sign Up for Newsletter</p>
            </div>
          </div>
          <div className='w-[60%]'>
            <form className='bg-white footer-top-newsletter d-flex align-items-center'>
              <input className='input' placeholder='Enter Your Email' type='text' />
              <button className='bg-[#FFD700]'><strong>Subscribe</strong></button>
            </form>
          </div>
        </div>
      </div>
      </div>



      <div className='container hidden max-lg:block'>
      {/* <div style={{zIndex:"7000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinksmedium  rounded-lg'>
  {adlinkmediumComponent}
</div>
<div style={{zIndex:"7000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinksmedium  rounded-lg'>
  {adlinkmediumComponent}
</div>
<div style={{zIndex:"5000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinks1 rounded-lg'>
  {adlink1Component}
</div> */}
      <div className='bg-black p-4 flex flex-col '>
        <form onSubmit={sendMessage} className='p-1  flex flex-col gap-[1.5rem] m-[1rem] items-start'>
          <div className='flex flex-col gap-1 text-[12px] w-full'>
            <input type='text' name='firstname' className='p-2 rounded-[4px] contact-border' required placeholder='Your Name'/>
          </div>
          <div className='flex flex-col gap-1 text-[12px] w-full'>
            <input type='text' name='email' className='p-2 rounded-[4px] contact-border' required placeholder='Email Address'/>
          </div>
          <div className='flex flex-col gap-1 text-[12px] w-full'>
            <textarea name='message' className='p-2 w-[100%] rounded-[6px] contact-border' required placeholder='Please enter your message'/>
          </div>
          <button type="submit" className='p-2 inline-block w-full rounded-[6px] mt-2 bg-black contact-button text-[#FFB04A]'>
            {buttonLoading ? (
              <div>
                <Buttonloader/>
              </div>
            ) : (
              'Submit'
            )}
          </button>
        </form>
        <div className='container'>
          <div className='flex items-center justify-between m-4'>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455019/Isioma_project/work/facebook_egls0e.png' alt='facebook' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455239/Isioma_project/work/twitter_njn3rw.png' alt='twitter' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455238/Isioma_project/work/linkedin_zxht6a.png' alt='linkedIn' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455238/Isioma_project/work/instagram_gt63ic.png' alt='instagram' width={20}/>
            </Link>
            <Link>
              <img className='' src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455241/Isioma_project/work/wow_s7fgmt.png' alt='anything' width={20}/>
            </Link>
          </div>
          <div>
            <div className=' flex flex-col gap-6'>
              <p className='text-sm text-white'>37b Aku street, Inside Red gate, Abule-ado, Satellite-town, Lagos, Nigeria. </p>
              <p className='text-sm text-white'>+2348164910957, +2347042380116, +2349069412463, +2348188317279</p>
              <p className='text-sm text-white'>campusify2@gmail.com.com, louisjoseph131@gmail.com, udegbueconfidence@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
      <div className='container flex gap-4 items-center justify-center mt-4'>
        <div>
          <Link to='/'><img className='border border-[#FFD700] rounded-[50%]' src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={40} alt='logo'/></Link>
        </div>
        <div>
          <NavLink to='/about'><span className='text-white'>About</span></NavLink>
        </div>
        |
        <div>
          <NavLink to='/contact'><span className='text-white'>Contact</span></NavLink>
        </div>
        <div className='flex p-4 m-4 w-[60%] gap-2 items-center justify-center'>
          <div className=''>
            <div className='footer-top-data d-flex align-items-center justify-content-center'>
              <p className='text-white'>Sign Up for Newsletter</p>
            </div>
          </div>
          <div className='w-[60%]'>
            <form className='bg-white footer-top-newsletter d-flex align-items-center'>
              <input className='input' placeholder='Enter Your Email' type='text' />
              <button className='bg-[#FFD700]'><strong>Subscribe</strong></button>
            </form>
          </div>
        </div>
      </div>
      </div>
      <div><Footer/></div>
    </div>
  );
};

export default Contact;
