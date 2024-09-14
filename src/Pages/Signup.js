import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { NavLink, Link} from 'react-router-dom';
import {Secondheader} from '../Components/Subheaders';
import Footer from '../Components/Footer'
import { schools, states } from '../Constants/Universities';
import {Minifooter} from '../Components/Subheaders';
import { ColorRing  } from 'react-loader-spinner';
import {Helmet} from 'react-helmet';
import { MdOutlineVisibility } from "react-icons/md";
import { MdOutlineVisibilityOff } from "react-icons/md";
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import { Bigloader } from '../Modals/Loaders';
import { Useralreadyexists, Userdoesnotexist, Resetpasswordlinkexpired, Incorrectpassword,Loginsuccessful,
         Createaccountsuccessful, Resetpasswordemail, Resetpasswordsuccessful, Createaccountmobileerror, Createaccountmobile2error } from '../Modals/Pages/Signin';
// import { Bigadlink1, Bigadlink2, Bigadlink3, Smalladlink2,Smalladlink1, Smalladlink3, Adlink1, Adlink2, Adlink3 } from '../Modals/Adslinks.js';

        


export const Signup = () => {
  const navigate = useNavigate();
  const [createAccountModals, setCreateAccountModals] = useState(false);
  const [createAccountErrorModals, setCreateAccountErrorModals] = useState(false);
  const [mobileErrorModal, setMobileErrorModal] = useState(false);
  const [mobile2ErrorModal, setMobile2ErrorModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passwordVisibility, setPasswordVisibility] = useState(false);
  const [activeTip, setActiveTip] = useState(null);

  const CREATE_USER_API_KEY = 'https://campusbuy.onrender.com/createuser';

  const mainBG = {
    backgroundImage: 'url("https://res.cloudinary.com/dneejvhch/image/upload/v1708949347/Campusbuy/Rectangle_308_zipoy3.png")',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height: '100%'
  };

  const modal = {
    position: 'fixed',
    top: '10%',
    right: '5%',
    zIndex: '4000',
    width: '50%,'
  }

  const customStyles = {
    placeholder: (provided) => ({
      ...provided,
      color: 'black',
      backgroundColor: '#F6BD63',
      fontWeight: 'bold',
    }),
    control: (provided) => ({
      ...provided,
      borderColor: 'black',
      borderWidth: 2,
      borderRadius: '0.375rem',
      backgroundColor: '#F6BD63',
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: 'black',
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: '#F6BD63',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#FEBD69' : '#F6BD63',
      color: 'black',
      '&:hover': {
        backgroundColor: '#FFD700',
      },
    }),
  };

  const SignupSchema = Yup.object().shape({
    firstname: Yup.string().required('First name is required'),
    lastname: Yup.string().required('Last name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    password: Yup.string()
      .matches(/^[A-Za-z0-9]+$/, 'Password can only contain letters and numbers')
      .min(8, 'Password must be at least 8 characters long')
      .required('Password is required'),
    mobile: Yup.string()
      .matches(/^[0-9]{11}$/, 'Mobile number must be exactly 11 digits and contain only numbers.')
      .required('Mobile number is required'),
    mobile2: Yup.string()
      .matches(/^[0-9]{11}$/, 'Mobile number must be exactly 11 digits and contain only numbers.')
      .required('Mobile number is required'),
    university: Yup.string().required('University is required'),
    sex: Yup.string().required('Gender is required'),
    address: Yup.string().required('Address is required'),
});

  const openCreateAccountModal = () => {
    setCreateAccountModals(true);
  };
  const closeCreateAccountModal = () => {
    setCreateAccountModals(false);
  };
  const openCreateAccountErrorModal = () => {
    setCreateAccountErrorModals(true);
  };
  const closeCreateAccountErrorModal = () => {
    setCreateAccountErrorModals(false);
  };
  const openMobileErrorModal = () => {
    setMobileErrorModal(true);
  };
  const closeMobileErrorModal = () => {
    setMobileErrorModal(false);
  };
  const openMobile2ErrorModal = () => {
    setMobile2ErrorModal(true);
  };
  const closeMobile2ErrorModal = () => {
    setMobile2ErrorModal(false);
  };
  const openLoading = () => {
    setLoading(true);
  };
  const closeLoading = () => {
    setLoading(false);
  };

  const showPassword = () => {
    setPasswordVisibility(true);
  };

  const hidePassword = () => {
    setPasswordVisibility(false);
  };

  const togglePassword = () => {
    if (passwordVisibility === false) {
      showPassword();
    } else {
      hidePassword();
    }
  };

  const renderComponent = () => {
    switch (passwordVisibility) {
      case true:
        return <MdOutlineVisibilityOff />;
      case false:
        return <MdOutlineVisibility />;
      default:
        return null;
    }
  };

  const tipsArray = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
  const getRandomTip = () => tipsArray[Math.floor(Math.random() * tipsArray.length)];

  useEffect(() => {
    const displayRandomTip = () => {
      const randomTip = getRandomTip();
      setActiveTip(randomTip);
    };

    const displayTipTimeout = setTimeout(() => {
      displayRandomTip();
    }, 50000);

    const changeTipInterval = setInterval(() => {
      displayRandomTip();
    }, 600000);

    return () => {
      clearTimeout(displayTipTimeout);
      clearInterval(changeTipInterval);
    };
  }, []);

  let tipComponent = null;

  if (activeTip === 'Pricetips') {
    tipComponent = <Pricetips closeTips={() => setActiveTip(null)} />;
  } else if (activeTip === 'Purchasetips') {
    tipComponent = <Purchasetips closeTips={() => setActiveTip(null)} />;
  } else if (activeTip === 'Bulkgoodstips') {
    tipComponent = <Bulkgoodstips closeTips={() => setActiveTip(null)} />;
  }

  // Ads Links setup starts here
// const [activeAdslink1, setActiveAdslink1] = useState(null);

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
  

//   const [activeAdslinkbig, setActiveAdslinkbig] = useState(null);

// const closeAdslinkbig = () => {
//     setActiveAdslinkbig(false);
// };

// const adslinkbigArray = ['Hotproducts', 'Yourwebsite', 'Importchina'];
// const getRandomAdlinkbig = () => adslinkbigArray[Math.floor(Math.random() * adslinkbigArray.length)];const selectAdslinkbig = Math.floor(Math.random() * 3); 
// useEffect(() => {
//     const displayRandomAdlinkbig = () => {
//       const randomAdlinkbig = getRandomAdlinkbig();
//       setActiveAdslinkbig(randomAdlinkbig);
//     };

//     // Display a random tip 30 seconds after the page mounts
//     const displayAdlinkbigTimeout = setTimeout(() => {
//       displayRandomAdlinkbig();
//     }, 10000);

//     // Change the tip every 90 seconds
//     const changeAdlinkbigInterval = setInterval(() => {
//       displayRandomAdlinkbig();
//     }, 600000);

//     // Clear the interval when the component unmounts
//     return () => {
//       clearTimeout(displayAdlinkbigTimeout);
//       clearInterval(changeAdlinkbigInterval);
//     };
//   }, []); // Empty dependency array ensures that this effect runs only once on mount

// let adlinkbigComponent = null;

//   if (activeAdslinkbig === 'Hotproducts') {
//     adlinkbigComponent = <Bigadlink1 closeAdslink={closeAdslinkbig} className='w-full'/>;
//   } else if (activeAdslinkbig === 'Yourwebsite') {
//     adlinkbigComponent = <Bigadlink2 closeAdslink={closeAdslinkbig} className='w-full'/>;
//   } else if (activeAdslinkbig === 'Importchina') {
//     adlinkbigComponent = <Bigadlink3 closeAdslink={closeAdslinkbig} className='w-full' />;
//   }
 
//   const [activeAdslinksmall, setActiveAdslinksmall] = useState(null);

// const closeAdslinksmall = () => {
//     setActiveAdslinksmall(false);
// };

// const adslinksmallArray = ['Freeairtime', 'Scholarship', 'Playgames'];
// const getRandomAdlinksmall = () => adslinksmallArray[Math.floor(Math.random() * adslinksmallArray.length)];const selectAdslinksmall = Math.floor(Math.random() * 3); 
// useEffect(() => {
//     const displayRandomAdlinksmall = () => {
//       const randomAdlinksmall = getRandomAdlinksmall();
//       setActiveAdslinksmall(randomAdlinksmall);
//     };

//     // Display a random tip 30 seconds after the page mounts
//     const displayAdlinksmallTimeout = setTimeout(() => {
//       displayRandomAdlinksmall();
//     }, 30000);

//     // Change the tip every 90 seconds
//     const changeAdlinksmallInterval = setInterval(() => {
//       displayRandomAdlinksmall();
//     }, 600000);

//     // Clear the interval when the component unmounts
//     return () => {
//       clearTimeout(displayAdlinksmallTimeout);
//       clearInterval(changeAdlinksmallInterval);
//     };
//   }, []); // Empty dependency array ensures that this effect runs only once on mount

// let adlinksmallComponent = null;

//   if (activeAdslinksmall === 'Freeairtime') {
//     adlinksmallComponent = <Smalladlink1 closeAdslink={closeAdslinksmall} />;
//   } else if (activeAdslinksmall === 'Scholarship') {
//     adlinksmallComponent = <Smalladlink2 closeAdslink={closeAdslinksmall} />;
//   } else if (activeAdslinksmall === 'Playgames') {
//     adlinksmallComponent = <Smalladlink3 closeAdslink={closeAdslinksmall} />;
//   }

// Ads Links setup ends here

  const createAccount = async (values, { setSubmitting }) => {
    try {
      openLoading();
      const response = await axios.post(CREATE_USER_API_KEY, values);
      if (response.data) {
        localStorage.setItem('userData', JSON.stringify(response.data));
        console.log(response.data)
        setTimeout(() => {
          localStorage.removeItem('userData');
        }, 24 * 60 * 60 * 1000);
  
        openCreateAccountModal();
        setTimeout(() => {
          closeCreateAccountModal();
          navigate('/');
        }, 5000);
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        openCreateAccountErrorModal();
        setTimeout(() => {
          closeCreateAccountErrorModal();
          navigate('/signin');
        }, 4000);
      }  else if (error.response && error.response.status === 411) {
        openMobileErrorModal();
      } else if (error.response && error.response.status === 412) {
        openMobile2ErrorModal();
      }  else {
        alert('Connection error. Please refresh your network');
      }
    } finally {
      closeLoading();
      setSubmitting(false);
    }
  };
  

  const sexOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'preferNotToSay', label: 'Prefer not to say' },
  ];

  return (

    <div className='' style={mainBG}>
       <Helmet>
   {/* Other meta tags */}
   <meta property="og:url" content="https://campusify.net/signin" />
   <meta property="og:title" content="Signin: Join the student market on campus" />
   <meta
     property="og:description"
     content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
   />
   <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
  {/* Add other Open Graph meta tags like og:site_name */}

    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="" />
    <meta property="og:url" content="https://campusify.net/signin" />
    <meta property="og:type" content="website" />

    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="" />
    </Helmet>
    <div className='w-[15%]  max-lg:w-[20%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
{/* <div style={{zIndex:"5000"}} className='w-[70%] all-round-adslinks1 max-lg:hidden rounded-lg'>
  {adlink1Component}
</div>

<div style={{zIndex:"8000"}} className='w-[70%] all-round-adslinksbig max-lg:hidden rounded-lg'>
   {adlinkbigComponent}
</div>
        <div style={{zIndex:"6000"}} className='w-[70%] all-round-adslinkssmall max-lg:hidden rounded-lg'>
  {adlinksmallComponent}
</div>
<div style={{zIndex:"8000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinksbig rounded-lg'>
   {adlinkbigComponent}
</div>
        <div style={{zIndex:"6000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinkssmall  rounded-lg'>
  {adlinksmallComponent}
</div>
<div style={{zIndex:"5000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinks1 rounded-lg'>
  {adlink1Component}
</div> */}
       <div className=''><Secondheader/></div>

<div className='max-lg:hidden w-[100%]'>
<div className='flex justify-between'>
<div className='bg-[#0C0908] w-[50%] py-[1rem] px-[2rem] text-white mt-[10rem] '>
<div className='flex justify-end items-center m-1 gap-20 mr-4'>
  <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={60} alt='logo'/></NavLink>
  <p className=' text-[12px] text-center'>Already have an account? <NavLink to='/signin'><strong>Sign in</strong></NavLink></p>
</div>
<div className='text-center m-1'>
  <h1 className=' text-xl m-2'><strong>Welcome to Campusify</strong></h1>
  <p className=' text-sm'>Sign up today and unlock a world of possiblities. Your adventure begins here.</p>
</div>
<div className='flex flex-col gap-1 justify-center items-center'>
<Formik
              initialValues={{
                firstname: '',
                lastname: '',
                email: '',
                password: '',
                mobile: '',
                mobile2: '',
                university: '',
                sex: '',
                address: ''
              }}
              validationSchema={SignupSchema}
              onSubmit={createAccount}
            >
                {({ isSubmitting }) => (

 <Form  className='p-1  w-full flex flex-col gap-1.5 mt-[1rem]'>
  
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='First Name'><strong>First Name</strong></label>
     <Field type='text' name='firstname' className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='First Name'/>
     <ErrorMessage name='firstname' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Last Name'><strong>Last Name</strong></label>
     <Field type='text' name='lastname' className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Last Name'/>
       <ErrorMessage name='lastname' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Email Address'><strong>Email Address</strong></label>
     <Field type='text' name='email' autoComplete="off" className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Email Address'/>
       <ErrorMessage name='email' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px]  '>
     <label className='text-bold' htmlFor='Password'><strong> Password</strong></label>
     <div className='relative rounded-[6px]  signup-border bg-[#F6BD63] text-black '>
     <Field type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Password'/>
     <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
     </div>
     <ErrorMessage name='password' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Phone Number'><strong>Phone Number</strong></label>
     <Field type='text' name='mobile' autoComplete="off" className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Phone Number'/>
       <ErrorMessage name='mobile' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Phone Number'><strong>Phone Number 2</strong></label>
     <Field type='text' name='mobile2' autoComplete="off" className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Second Phone Number'/>
       <ErrorMessage name='mobile2' component='div' className='text-red-500' />
   </div>
   <div className="col-span-2">
  <label className="font-bold">University</label>
  <Field name="university">
    {({ field, form }) => (
      <Select
        options={schools}
        styles={customStyles}
        placeholder="Select School"
        isClearable
        value={schools.find(option => option.value === field.value) || null}
        onChange={(option) => form.setFieldValue(field.name, option ? option.value : '')}
      />
    )}
  </Field>
  <ErrorMessage name="university" component="div" className="text-red-500 text-sm" />
</div>



<div className="col-span-2">
  <label className="font-bold">Gender</label>
  <Field name="sex">
    {({ field, form }) => (
      <Select
        options={sexOptions}
        styles={customStyles}
        placeholder="Select Gender"
        value={sexOptions.find(option => option.value === field.value) || null}
        onChange={(option) => form.setFieldValue(field.name, option ? option.value : '')}
      />
    )}
  </Field>
  <ErrorMessage name="sex" component="div" className="text-red-500 text-sm" />
</div>

                  <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Address'><strong>Address</strong></label>
     <Field type='text' name='address' className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Address'/>
     <ErrorMessage name='address' component='div' className='text-red-500' />
   </div>
   
   <NavLink to='/forgotpassword' disabled={isSubmitting} className='text-[12px]'>Forgot Password ?</NavLink>

   <button type="submit" className='p-2 inline-block w-full rounded-[6px] mt-2 bg-black border-2 border-[#FFD700] text-[#FFB04A]'>Submit</button>
 </Form>
)}
</Formik>
 </div>
 <div className='text-xl text-center my-5'><Link  to='/contact'><strong>Send us a Message</strong></Link></div>
 </div>
 <div className='w-[50%] text-center p-2'>
   <div className=' text-white  mt-[8rem]'>
     <h1 className=' text-2xl m-4'><strong>Campusify</strong></h1>
     <p className='my-2'>For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc. Campusify is the place you need to be to find these things</p>
   </div>
   <img src='https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png' alt='model'
 />
 </div>
 </div>


 <div  style={{position: "fixed", top: "50%", left:"50%"}}>
  {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
  <p style={{ color: 'white', marginTop: '10px' }}>Creating account. Please wait...</p>
 <div className='w-[70%] my-[6rem] ml-[6rem]'><Bigloader /></div>
   </div>}
 </div>
   {createAccountModals && <div style={modal}><Createaccountsuccessful  closeModal={closeCreateAccountModal}/></div>}
   {createAccountErrorModals && <div style={modal}><Useralreadyexists closeModal={closeCreateAccountErrorModal}/></div>}
   {mobileErrorModal && <div style={modal}><Createaccountmobileerror closeModal={closeMobileErrorModal}/></div>}
   {mobile2ErrorModal && <div style={modal}><Createaccountmobile2error closeModal={closeMobile2ErrorModal}/></div>}
 </div>

         
 <div className='hidden max-lg:block w-[100%]'>
<div className=''>
<div className='w-[100%] text-center p-2'>
<p style={{position: "fixed", top: "15%", left:"5%", zIndex:"3000" }} className='text-[10px] text-center text-white'>Already have an account? <NavLink to='/signin'><strong className='text-[#F6BD63]'>Sign in</strong></NavLink></p>
<img className='' src='https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png' alt='model'
/>
   <div className=' text-white'>
     <h1 className=' text-xl m-4'><strong>Campusify</strong></h1>
     <p className='my-2'>Sign up today and unlock a world of possiblities. Your adventure begins here.</p>
   </div>
 </div>
<div className='bg-[#0C0908] w-[100%] py-[1rem] px-[2rem] text-white  '>

<div className='flex flex-col gap-1 justify-center items-center'>
<Formik
              initialValues={{
                firstname: '',
                lastname: '',
                email: '',
                password: '',
                mobile: '',
                mobile2: '',
                university: '',
                sex: '',
                address: ''
              }}
              validationSchema={SignupSchema}
              onSubmit={createAccount}
            >
                {({ isSubmitting }) => (

 <Form  className='p-1  w-full flex flex-col gap-1.5 mt-[1rem]'>
  
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='First Name'><strong>First Name</strong></label>
     <Field type='text' name='firstname' className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='First Name'/>
     <ErrorMessage name='firstname' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Last Name'><strong>Last Name</strong></label>
     <Field type='text' name='lastname' className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Last Name'/>
       <ErrorMessage name='lastname' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Email Address'><strong>Email Address</strong></label>
     <Field type='text' name='email' autoComplete="off" className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Email Address'/>
       <ErrorMessage name='email' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px]  '>
     <label className='text-bold' htmlFor='Password'><strong> Password</strong></label>
     <div className='relative rounded-[6px]  signup-border bg-[#F6BD63] text-black '>
     <Field type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Password'/>
     <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
     </div>
     <ErrorMessage name='password' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Phone Number'><strong>Phone Number</strong></label>
     <Field type='text' name='mobile' autoComplete="off" className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Phone Number'/>
       <ErrorMessage name='mobile' component='div' className='text-red-500' />
   </div>
   <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Phone Number'><strong>Phone Number 2</strong></label>
     <Field type='text' name='mobile2' autoComplete="off" className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Second Phone Number'/>
       <ErrorMessage name='mobile2' component='div' className='text-red-500' />
   </div>
   <div className="col-span-2">
  <label className="font-bold">University</label>
  <Field name="university">
    {({ field, form }) => (
      <Select
        options={schools}
        styles={customStyles}
        placeholder="Select School"
        isClearable
        value={schools.find(option => option.value === field.value) || null}
        onChange={(option) => form.setFieldValue(field.name, option ? option.value : '')}
      />
    )}
  </Field>
  <ErrorMessage name="university" component="div" className="text-red-500 text-sm" />
</div>



<div className="col-span-2">
  <label className="font-bold">Gender</label>
  <Field name="sex">
    {({ field, form }) => (
      <Select
        options={sexOptions}
        styles={customStyles}
        placeholder="Select Gender"
        value={sexOptions.find(option => option.value === field.value) || null}
        onChange={(option) => form.setFieldValue(field.name, option ? option.value : '')}
      />
    )}
  </Field>
  <ErrorMessage name="sex" component="div" className="text-red-500 text-sm" />
</div>

                  <div className='flex flex-col gap-1  text-[12px] '>
     <label className='text-bold' htmlFor='Address'><strong>Address</strong></label>
     <Field type='text' name='address' className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Address'/>
     <ErrorMessage name='address' component='div' className='text-red-500' />
   </div>
   
   <NavLink to='/forgotpassword' disabled={isSubmitting} className='text-[12px]'>Forgot Password ?</NavLink>

   <button type="submit" className='p-2 inline-block w-full rounded-[6px] mt-2 bg-black border-2 border-[#FFD700] text-[#FFB04A]'>Submit</button>
 </Form>
)}
</Formik>
 </div>
 <div className='text-xl text-center my-5'><Link  to='/contact'><strong>Send us a Message</strong></Link></div>
 </div>
 
 </div>


 <div  style={{position: "fixed", top: "50%", left:"50%"}}>
  {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
  <p style={{ color: 'white', marginTop: '10px' }}>Creating account. Please wait...</p>
 <div className='w-[70%] my-[6rem]'><Bigloader /></div>
   </div>}
 </div>
   {createAccountModals && <div style={modal}><Createaccountsuccessful  closeModal={closeCreateAccountModal}/></div>}
   {createAccountErrorModals && <div style={modal}><Useralreadyexists closeModal={closeCreateAccountErrorModal}/></div>}
   {mobileErrorModal && <div style={modal}><Createaccountmobileerror closeModal={closeMobileErrorModal}/></div>}
   {mobile2ErrorModal && <div style={modal}><Createaccountmobile2error closeModal={closeMobile2ErrorModal}/></div>}
   <div><Footer/></div>
 </div>
         {createAccountModals && <div className=' border p-4'><Createaccountsuccessful/></div>}
         {createAccountErrorModals && <div className=' border p-4'><Useralreadyexists/></div>}
     </div>
  );
};

export const Signin = () => {
  const mainBG = {
    backgroundImage: 'url("https://res.cloudinary.com/dneejvhch/image/upload/v1708949347/Campusbuy/Rectangle_308_zipoy3.png")',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height: '100%',
  };

  const modal = {
    position: 'fixed',
    top: '10%',
    right: '5%',
    zIndex: '4000',
    width: '100%',
  };

  const [passwordVisibility, setPasswordVisibility] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginModals, setLoginModals] = useState(false);
  const [unexistingUserModals, setUnexistingUserModals] = useState(false);
  const [unauthorizedModals, setUnauthorizedModals] = useState(false);
  const [emailValidation, setEmailValidation] = useState(false);
  const [passwordValidation, setPasswordValidation] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const LOGIN_API_KEY = 'https://campusbuy.onrender.com/login';

  const showPassword = () => setPasswordVisibility(true);
  const hidePassword = () => setPasswordVisibility(false);

  const togglePassword = () => {
    if (passwordVisibility) {
      hidePassword();
    } else {
      showPassword();
    }
  };

  const renderComponent = () => {
    return passwordVisibility ? <MdOutlineVisibilityOff /> : <MdOutlineVisibility />;
  };

  const handleEmailValidation = () => setEmailValidation(true);
  const handlePasswordValidation = () => setPasswordValidation(true);
  const closeEmailValidation = () => setEmailValidation(false);
  const closePasswordValidation = () => setPasswordValidation(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'email') {
      if (!value.includes('@')) {
        handleEmailValidation();
      } else {
        closeEmailValidation();
      }
    }

    if (name === 'password') {
      const passwordPattern = /^[a-zA-Z0-9]*$/;
      if (!passwordPattern.test(value)) {
        handlePasswordValidation();
      } else if (value.length < 8) {
        handlePasswordValidation();
      } else {
        closePasswordValidation();
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(LOGIN_API_KEY, formData);
      if (response.data) {
        localStorage.setItem('userData', JSON.stringify(response.data));
        setLoginModals(true);
        setTimeout(() => {
          setLoginModals(false);
          navigate('/');
        }, 3000);
      }
    } catch (error) {
      if (error.response?.status === 403) {
        setUnexistingUserModals(true);
        setTimeout(() => {
          setUnexistingUserModals(false);
          navigate('/signup');
        }, 4000);
      } else if (error.response?.status === 401) {
        setUnauthorizedModals(true);
        setTimeout(() => setUnauthorizedModals(false), 3000);
      } else {
        alert('Connection error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="" style={mainBG}>
      <Secondheader />
      <div className="max-lg:hidden w-[100%]">
        <div className="flex justify-between">
          <div className="bg-[#0C0908] w-[50%] py-[1rem] px-[2rem] text-white mt-[10rem]">
          <div className='flex justify-end items-center my-4 mr-[6rem] gap-20'>
  <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={60} alt='logo'/></NavLink>
  <p className=' text-[12px] text-center'>Don't have an account? <NavLink to='/signup'><strong>Sign up</strong></NavLink></p>
</div>
            <div className="text-center m-1">
              <h1 className="text-xl m-2"><strong>Welcome to Campusify</strong></h1>
              <p className="text-sm">Sign in today and unlock a world of possibilities. Your adventure begins here.</p>
            </div>
            <form onSubmit={handleLogin} className="flex flex-col gap-2 mt-4">
              <div className='flex flex-col gap-2 m-2 p-2'>
                <label>Email Address</label>
                <input
                  type='text'
                  placeholder='Email Address'
                  value={formData.email}
                  name='email'
                  className="p-2 w-full rounded signup-border bg-[#F6BD63] text-black"
                  onChange={handleChange}
                />
                {emailValidation && <strong className='text-sm mx-2 text-[#8B0000]'>Invalid email address!</strong>}
              </div>

              <div className='flex flex-col gap-2 m-2 p-2'>
                <label>Password</label>
                <div className="relative">
                  <input
                    type={passwordVisibility ? "text" : "password"}
                    placeholder='Password'
                    value={formData.password}
                    name='password'
                    className="p-2 w-full rounded signup-border bg-[#F6BD63] text-black"
                    onChange={handleChange}
                  />
                  <div style={{ left: "85%", top: "40%" }} className='absolute text-black' onClick={togglePassword}>
                    {renderComponent()}
                  </div>
                </div>
                {passwordValidation && <strong className='text-sm mx-2 text-[#8B0000]'>Password must be more than 8 characters and contain only letters and digits.</strong>}
              </div>

              <NavLink to="/forgotpassword" className="text-xs">Forgot Password?</NavLink>

              <button
                type="submit"
                className="p-2 bg-black border-2 border-[#FFD700] text-[#FFB04A] w-full rounded mt-2"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="w-[50%] text-center p-2">
            <div className="text-white mt-[8rem]">
              <h1 className="text-2xl m-4"><strong>Campusify</strong></h1>
              <p className="my-2">For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc.</p>
            </div>
            <img
              src="https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png"
              alt="model"
            />
          </div>
        </div>
      </div>
      <div className='hidden max-lg:block w-full'>
        <div className='bg-[#0C0908] w-full py-4 px-4 text-white'>
          <div className='flex justify-between items-center mb-4 mt-[4rem]'>
            <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={50} alt='logo'/></NavLink>
            <p className='text-[10px] text-center'>Don't have an account? <NavLink to='/signup'><strong className='text-[#F6BD63]'>Sign up</strong></NavLink></p>
          </div>
          
          <div className="text-center mb-4">
            <h1 className="text-lg m-2"><strong>Welcome to Campusify</strong></h1>
            <p className="text-xs">Sign in today and unlock a world of possibilities. Your adventure begins here.</p>
          </div>
          <div className='text-center my-4'>
          <img
            src="https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png"
            alt="model"
            className='mx-auto'
          />
          <div className="text-white mt-4">
            <h1 className="text-lg m-2"><strong>Campusify</strong></h1>
            <p className="text-sm my-2">For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc.</p>
          </div>
        </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-2">
            <div className='flex flex-col gap-1 m-2 p-2'>
              <label className='text-xs font-bold'>Email Address</label>
              <input
                type='text'
                placeholder='Email Address'
                value={formData.email}
                name='email'
                className="p-2 rounded bg-[#F6BD63] text-black"
                onChange={handleChange}
              />
              {emailValidation && <strong className='text-xs mx-2 text-[#8B0000]'>Invalid email address!</strong>}
            </div>

            <div className='flex flex-col gap-1 m-2 p-2'>
              <label className='text-xs font-bold'>Password</label>
              <div className="relative">
                <input
                  type={passwordVisibility ? "text" : "password"}
                  placeholder='Password'
                  value={formData.password}
                  name='password'
                  className="p-2 w-full rounded bg-[#F6BD63] text-black"
                  onChange={handleChange}
                />
                <div style={{ left: "85%", top: "40%" }} className='absolute text-black' onClick={togglePassword}>
                  {renderComponent()}
                </div>
              </div>
              {passwordValidation && <strong className='text-xs mx-2 text-[#8B0000]'>Password must be more than 8 characters and contain only letters and digits.</strong>}
            </div>

            <NavLink to="/forgotpassword" className="text-[10px]">Forgot Password?</NavLink>

            <button
              type="submit"
              className="p-2 bg-black border-2 border-[#FFD700] text-[#FFB04A] w-full rounded mt-2"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
      {loading && (
        <div className="fixed w-[60%] top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
          <div className="loading-modal flex flex-col items-center">
            <p className="text-white mb-2">Logging in. Please wait...</p>
            <Bigloader />
          </div>
        </div>
      )}      
      {loginModals && <div style={modal}><Loginsuccessful closeModal={() => setLoginModals(false)} /></div>}
      {unauthorizedModals && <div style={modal}><Incorrectpassword closeModal={() => setUnauthorizedModals(false)} /></div>}
      {unexistingUserModals && <div style={modal}><Userdoesnotexist closeModal={() => setUnexistingUserModals(false)} /></div>}
      <div><Footer/></div>
    </div>
  );
};

export const Forgotpassword = () => {
  const mainBG = {
    backgroundImage: 'url("https://res.cloudinary.com/dneejvhch/image/upload/v1708949347/Campusbuy/Rectangle_308_zipoy3.png")',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height: '100%',
  };

  const modal = {
    position: 'fixed',
    top: '10%',
    right: '5%',
    zIndex: '4000',
    width: '50%',
  };

  const [loading, setLoading] = useState(false); // Loading state
  const [activeTip, setActiveTip] = useState(null);
  const [forgotPasswordModal, setForgotPasswordModal] = useState(false);
  const [unexistingUserModals, setUnexistingUserModals] = useState(false);
  const navigate = useNavigate();
  const [emailValidation, setEmailValidation] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
  });
  const handleEmailValidation = () => setEmailValidation(true);
  const closeEmailValidation = () => setEmailValidation(false);

  const tipsArray = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
  const getRandomTip = () => tipsArray[Math.floor(Math.random() * tipsArray.length)];

  useEffect(() => {
    const displayRandomTip = () => {
      setActiveTip(getRandomTip());
    };

    const displayTipTimeout = setTimeout(displayRandomTip, 50000);
    const changeTipInterval = setInterval(displayRandomTip, 600000);

    return () => {
      clearTimeout(displayTipTimeout);
      clearInterval(changeTipInterval);
    };
  }, []);

  const closeTips = () => setActiveTip(null);

  let tipComponent = null;
  if (activeTip === 'Pricetips') {
    tipComponent = <Pricetips closeTips={closeTips} />;
  } else if (activeTip === 'Purchasetips') {
    tipComponent = <Purchasetips closeTips={closeTips} />;
  } else if (activeTip === 'Bulkgoodstips') {
    tipComponent = <Bulkgoodstips closeTips={closeTips} />;
  }

  const openForgotPasswordModal = () => setForgotPasswordModal(true);
  const closeForgotPasswordModal = () => setForgotPasswordModal(false);
  const openUnexistingUserModal = () => setUnexistingUserModals(true);
  const closeUnexistingUserModal = () => setUnexistingUserModals(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'email') {
      if (!value.includes('@')) {
        handleEmailValidation();
      } else {
        closeEmailValidation();
      }
    }
  };

  const forgotPassword = async (e) => {
    e.preventDefault();
    openLoading();

    try {
      // const formData = new FormData(e.target);
      // const userData = {};
      // formData.forEach((value, key) => (userData[key] = value));

      const response = await axios.post('https://campusbuy.onrender.com/forgotpassword', formData);

      if (response.data) {
        openForgotPasswordModal();
        e.target.reset();
        setTimeout(closeForgotPasswordModal, 5000);
      } else {
        alert('Connection error. Please refresh your network');
      }
    } catch (error) {
      if (error.response?.status === 401) {
        openUnexistingUserModal();
        setTimeout(() => {
          closeUnexistingUserModal();
          navigate('/signup');
        }, 4000);
      } else {
        alert('Connection error. Please refresh your network');
        console.error('Error resetting your password:', error);
      }
    } finally {
      closeLoading();
    }
  };

  const openLoading = () => setLoading(true);
  const closeLoading = () => setLoading(false);

  return (
    <div className="w-[100%]" style={mainBG}>
      <Helmet>
        <meta property="og:url" content="https://campusify.net/forgotpassword" />
        <meta property="og:title" content="Forgot Password: Retrieve your password" />
        <meta
          property="og:description"
          content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png"
        />
        <meta property="og:site_name" content="Campusify" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <div className="w-[15%] max-lg:w-[20%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]">
        {tipComponent}
      </div>
      <div className="">
        <Secondheader />
      </div>
      <div className="max-lg:hidden w-[100%]">
        <div className="flex justify-between">
          <div className="bg-[#0C0908] w-[50%] py-[1rem] px-[2rem] text-white mt-[10rem]">
          <div className='flex justify-end items-center my-4 mr-[6rem] gap-20'>
  <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={60} alt='logo'/></NavLink>
  <p className=' text-[12px] text-center'>Don't have an account? <NavLink to='/signup'><strong>Sign up</strong></NavLink></p>
</div>
            <div className="text-center m-1">
              <h1 className="text-xl m-2"><strong>Welcome to Campusify</strong></h1>
              <p className="text-lg">Input your email to retrieve your password.</p>
              </div>
            <form onSubmit={forgotPassword} className="flex flex-col gap-2 mt-4">
              <div className='flex flex-col gap-2 m-2 p-2'>
                <label>Email Address</label>
                <input
                  type='text'
                  placeholder='Email Address'
                  value={formData.email}
                  name='email'
                  className="p-2 w-full rounded signup-border bg-[#F6BD63] text-black"
                  onChange={handleChange}
                />
                {emailValidation && <strong className='text-sm mx-2 text-[#8B0000]'>Invalid email address!</strong>}
              </div>
              <NavLink to="/signin" className="text-xs">Sign in</NavLink>

              <button
                type="submit"
                className="p-2 bg-black border-2 border-[#FFD700] text-[#FFB04A] w-full rounded mt-2"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="w-[50%] text-center p-2">
            <div className="text-white mt-[8rem]">
              <h1 className="text-2xl m-4"><strong>Campusify</strong></h1>
              <p className="my-2">For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc.</p>
            </div>
            <img
              src="https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png"
              alt="model"
            />
          </div>
        </div>
      </div>
      <div className='hidden max-lg:block w-full'>
        <div className='bg-[#0C0908] w-full py-4 px-4 text-white'>
          <div className='flex justify-between items-center mb-4 mt-[4rem]'>
            <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={50} alt='logo'/></NavLink>
            <p className='text-[10px] text-center'>Don't have an account? <NavLink to='/signup'><strong className='text-[#F6BD63]'>Sign up</strong></NavLink></p>
          </div>
          
          <div className="text-center mb-4">
            <h1 className="text-lg m-2"><strong>Welcome to Campusify</strong></h1>
            <p className="text-lg">Input your email to retrieve your password.</p>
          </div>
          <div className='text-center my-4'>
          <img
            src="https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png"
            alt="model"
            className='mx-auto'
          />
          <div className="text-white mt-4">
            <h1 className="text-lg m-2"><strong>Campusify</strong></h1>
            <p className="text-sm my-2">For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc.</p>
          </div>
        </div>
          <form onSubmit={forgotPassword} className="flex flex-col gap-2">
            <div className='flex flex-col gap-1 m-2 p-2'>
              <label className='text-xs font-bold'>Email Address</label>
              <input
                type='text'
                placeholder='Email Address'
                value={formData.email}
                name='email'
                className="p-2 rounded bg-[#F6BD63] text-black"
                onChange={handleChange}
              />
              {emailValidation && <strong className='text-xs mx-2 text-[#8B0000]'>Invalid email address!</strong>}
            </div>
            <NavLink to="/signin" className="text-[10px]">Sign in</NavLink>

            <button
              type="submit"
              className="p-2 bg-black border-2 border-[#FFD700] text-[#FFB04A] w-full rounded mt-2"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
      <div  style={{position: "fixed", top: "50%", left:"50%"}}>
   {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
   <p style={{ color: 'white', marginTop: '10px' }}>Sending email. Please wait...</p>
  <div className='w-[70%] my-[6rem] ml-[6rem]'><Bigloader  /></div>
    </div>}
  </div>
   {forgotPasswordModal && <div  style={modal}><Resetpasswordemail closeModal={closeForgotPasswordModal}/></div>}
   {unexistingUserModals && <div  style={modal}><Userdoesnotexist closeModal={closeUnexistingUserModal}/></div>}
      <Footer />
    </div>
  );
};

// export const Resetpassword = ()=> {


// const [loading, setLoading] = useState(false); // Add loading state
// const [passwordVisibility, setPasswordVisibility] = useState(false);


// const mainBG = {
//   backgroundImage: 'url("https://res.cloudinary.com/dneejvhch/image/upload/v1708949347/Campusbuy/Rectangle_308_zipoy3.png")',
//   backgroundSize: 'cover', // or 'contain' based on your preference
//   backgroundRepeat: 'no-repeat',
//   backgroundPosition: 'center center',
//   width: '100%',
//   height: '100%'
// };

// const modal = {
//     position: 'fixed',
//     top: '10%',
//     right: '5%',
//     zIndex: '4000',
//     width: '50%,'
//   }





// const showPassword = ()=> {
// setPasswordVisibility(true)
// }

// const hidepassword = ()=> {
// setPasswordVisibility(false)
// }

// const togglePassword =()=>{
//       if (passwordVisibility === false){
//         showPassword()
//       }else{
//         hidepassword()
      
//       }
//     }

//     const renderComponent = () => {
//       switch (passwordVisibility) {
//         case true:
//           return <MdOutlineVisibilityOff />;
//         case false:
//           return <MdOutlineVisibility />;
//         default:
//           return null;
//       }
//     };



//  const [activeTip, setActiveTip] = useState(null);




// const closeTips = () => {
//     setActiveTip(false);
// };

// const openLoading = () => {
//     setLoading(true);
// };
// const closeLoading = () => {
//     setLoading(false);
// };


// const tipsArray = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
// const getRandomTip = () => tipsArray[Math.floor(Math.random() * tipsArray.length)];const selectTips = Math.floor(Math.random() * 3); 
// useEffect(() => {
//     const displayRandomTip = () => {
//       const randomTip = getRandomTip();
//       setActiveTip(randomTip);
//     };

//     // Display a random tip 30 seconds after the page mounts
//     const displayTipTimeout = setTimeout(() => {
//       displayRandomTip();
//     }, 50000);

//     // Change the tip every 10 minutes
//     const changeTipInterval = setInterval(() => {
//       displayRandomTip();
//     }, 600000);

//     // Clear the interval when the component unmounts
//     return () => {
//       clearTimeout(displayTipTimeout);
//       clearInterval(changeTipInterval);
//     };
//   }, []); // Empty dependency array ensures that this effect runs only once on mount

// let tipComponent = null;

//   if (activeTip === 'Pricetips') {
//     tipComponent = <Pricetips closeTips={closeTips} />;
//   } else if (activeTip === 'Purchasetips') {
//     tipComponent = <Purchasetips closeTips={closeTips} />;
//   } else if (activeTip === 'Bulkgoodstips') {
//     tipComponent = <Bulkgoodstips closeTips={closeTips} />;
//   }



//     const navigate = useNavigate();
//     const [loginModals, setLoginModals] = useState(false);
//     const [resetPasswordModals, setResetPasswordModals] = useState(false);
//     const parsedUserData = JSON.parse(localStorage.getItem('userData'));  
    // const FINDUSER_API_KEY= 'https://campusbuy.onrender.com/finduser';  
    // const RESETPASSWORD_API_KEY= 'https://campusbuy.onrender.com/resetpassword';  
//     const openLoginModal = () => {
//         setLoginModals(true);
//     };
//     const closeLoginModal = () => {
//         setLoginModals(false);
//     };
//     const openResetPasswordModal = () => {
//         setResetPasswordModals(true);
//     };
//     const closeResetPasswordModal = () => {
//         setResetPasswordModals(false);
//     };
    
//     console.log(parsedUserData);

// const LoginSchema = Yup.object().shape({
//   email: Yup.string().email('Invalid email').required('Email is required'),
//   password: Yup.string()
//     .matches(/^[A-Za-z0-9]+$/, 'Password can only contain letters and numbers')
//     .min(8, 'Password must be at least 8 characters long')
//     .required('Password is required')
// });    

//     const Login = async (values, { resetForm }) => {
//       try {
//           openLoading(); 
//           // Making a POST request to find the user
//           const userResponse = await axios.post(FINDUSER_API_KEY, values);
          
//           // Extracting the passwordResetToken from the user response
//           const user = userResponse.data;
//           console.log(user);
//           const { resetToken } = user;
          
//           // Checking if passwordResetToken exists
//           if (!resetToken) {
//               throw new Error('Password reset token not found');
//           }
  
//           // Making a PUT request to reset the password
//           const response = await axios.put(`${RESETPASSWORD_API_KEY}/${resetToken}`, values);
  
//           if (response) {
//               console.log(response.data);
//               await openLoginModal();
//               resetForm();
  
//               setTimeout(() => {
//                   closeLoginModal();
//                   navigate('/signin');
//               }, 5000);
//           }
  
//       } catch (error) {
//           if (error.response) {
//               if (error.response && error.response.status === 401) {
//                   openResetPasswordModal(true);
//                   setTimeout(() => {
//                       closeResetPasswordModal();
//                       navigate('/forgotpassword');
//                   }, 4000);
//               } else {
//                   alert('Connection error. Please refresh your network');
//                   console.error(error);
//               }
//           } else {
//               alert('Connection error. Please refresh your network');
//               console.error('Error Resetting your Password:', error);
//           }
//       } finally {
//           closeLoading(); // Set loading to false after the request (whether success or failure)
//       }
//   };
    
//        return(
//         <div className='' style={mainBG}>
//         <Helmet>
//     {/* Other meta tags */}
//     <meta property="og:url" content="https://campusify.net/signin" />
//     <meta property="og:title" content="Signin: Join the student market on campus" />
//     <meta
//       property="og:description"
//       content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
//     />
//     <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
//    {/* Add other Open Graph meta tags like og:site_name */}
 
//      <meta property="og:title" content="Campusify" />
//      <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
//      <meta property="og:image" content="" />
//      <meta property="og:url" content="https://campusify.net/signin" />
//      <meta property="og:type" content="website" />
 
     
//      <meta name="twitter:card" content="summary_large_image" />
//      <meta name="twitter:title" content="Campusify" />
//      <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
//      <meta name="twitter:image" content="" />
//      </Helmet>
//      <div className='w-[15%]  max-lg:w-[20%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
//    {tipComponent}
//  </div>
//         <div className=''><Secondheader/></div>
 
//  <div className='max-lg:hidden w-[100%]'>
//  <div className='flex justify-between'>
//  <div className='bg-[#0C0908] w-[50%] py-[1rem] px-[2rem] text-white mt-[10rem]'>
//  <div className='flex justify-end items-center m-1 gap-20 mr-4'>
//    <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={60} alt='logo'/></NavLink>
//    <p className=' text-[12px] text-center'>Don't have an account? <NavLink to='/signup'><strong>Sign up</strong></NavLink></p>
//  </div>
//  <div className='text-center m-1'>
//    <h1 className=' text-xl m-2'><strong>Welcome to Campusify</strong></h1>
//    <p className=' text-sm'>Retrieve your password today and unlock a world of possiblities. Your adventure begins here.</p>
//  </div>
//  <div className='flex flex-col gap-1 justify-center items-center'>
//  <Formik
//                  initialValues={{ email: '', password: '' }}
//                  validationSchema={LoginSchema}
//                  onSubmit={Login}
//                >
//                  {({ isSubmitting }) => (
 
//   <Form  className='p-1  w-full flex flex-col gap-1.5 mt-[1rem]'>
   
//     <div className='flex flex-col gap-1  text-[12px] '>
//       <label className='text-bold' htmlFor='Email Address'><strong>Email Address</strong></label>
//       <Field type='text' name='email' autoComplete="off"   className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Email Address'/>
//          <ErrorMessage name='email'  component='div' className='text-red-500' />
//     </div>
//     <div className='flex flex-col gap-1  text-[12px]  '>
//       <label className='text-bold' htmlFor='Password'><strong> Password</strong></label>
//       <div className='relative rounded-[6px]  signup-border bg-[#F6BD63] text-black '>
//       <Field type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Password'/>
//       <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
//       </div>
//       <ErrorMessage name='password' component='div' className='text-red-500' />
//     </div>
//     <NavLink to='/forgotpassword' disabled={isSubmitting} className='text-[12px]'>Forgot Password ?</NavLink>
 
//     <button type="submit" className='p-2 inline-block w-full rounded-[6px] mt-2 bg-black border-2 border-[#FFD700] text-[#FFB04A]'>Submit</button>
//   </Form>
//  )}
//  </Formik>
//   </div>
//   <div className='text-xl text-center my-5'><Link  to='/contact'><strong>Send us a Message</strong></Link></div>
//   </div>
//   <div className='w-[50%] text-center p-2'>
//     <div className=' text-white  '>
//       <h1 className=' text-2xl m-4'><strong>Campusify</strong></h1>
//       <p className='my-2'>For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc. Campusify is the place you need to be to find these things</p>
//     </div>
//     <img src='https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png' alt='model'
//   />
//   </div>
//   </div>
 
 
//   <div  style={{position: "fixed", top: "50%", left:"50%"}}>
//   {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
//   <p style={{ color: 'white', marginTop: '10px' }}>Resetting password. Please wait...</p>
//  <div className='w-[70%] my-[6rem] ml-[6rem]'><Bigloader 
//    /></div>
//    </div>}
//  </div>
//   {loginModals && <div style={modal}><Resetpasswordsuccessful closeModal={closeLoginModal}/></div>}
//   {resetPasswordModals && <div style={modal}><Resetpasswordlinkexpired closeModal={closeResetPasswordModal}/></div>}
//   </div>
 
          
//   <div className='hidden max-lg:block w-[100%]'>
// <div className=''>
// <div className='w-[100%] text-center p-2'>
// <p style={{position: "fixed", top: "15%", left:"5%", zIndex:"3000" }} className='text-[10px] text-center text-white'>Don't have an account? <NavLink to='/signup'><strong className='text-[#F6BD63]'>Sign up</strong></NavLink></p>
// <img className='mt-[8rem]' src='https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png' alt='model'
// />
//    <div className=' text-white'>
//      <h1 className=' text-xl m-4'><strong>Campusify</strong></h1>
//      <p className=' text-sm'>Retrieve your password today and unlock a world of possiblities. Your adventure begins here.</p>
//      </div>
//  </div>
// <div className='bg-[#0C0908] w-[100%] py-[1rem] px-[2rem] text-white  '>

// <div className='flex flex-col gap-1 justify-center items-center'>
// <Formik
//                 initialValues={{ email: '', password: '' }}
//                 validationSchema={LoginSchema}
//                 onSubmit={Login}
//               >
//                 {({ isSubmitting }) => (

//  <Form  className='p-1  w-full flex flex-col gap-1.5 mt-[1rem]'>
//    <div className='flex flex-col gap-1  text-[12px] '>
//      <label className='text-bold' htmlFor='Email Address'><strong>Email Address</strong></label>
//      <Field type='text' name='email' autoComplete="off"   className='p-2 rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Email Address'/>
//        <ErrorMessage name='email' component='div' className='text-red-500' />
//    </div>
//    <div className='flex flex-col gap-1  text-[12px]  '>
//      <label className='text-bold' htmlFor='Password'><strong> Password</strong></label>
//      <div className='relative rounded-[6px]  signup-border bg-[#F6BD63] text-black '>
//      <Field type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] rounded-[6px] signup-border bg-[#F6BD63] text-black' required placeholder='Password'/>
//      <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
//      </div>
//      <ErrorMessage name='password' component='div' className='text-red-500' />
//    </div>
//    <NavLink to='/forgotpassword' disabled={isSubmitting} className='text-[12px]'>Forgot Password ?</NavLink>

//    <button type="submit" className='p-2 inline-block w-full rounded-[6px] mt-2 bg-black border-2 border-[#FFD700] text-[#FFB04A]'>Submit</button>
//  </Form>
// )}
// </Formik>
//  </div>
//  <div className='text-xl text-center my-5'><Link  to='/contact'><strong>Send us a Message</strong></Link></div>
//  </div>
 
//  </div>
//  <div  style={{position: "fixed", top: "50%", left:"50%"}}>
//   {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
//   <p style={{ color: 'white', marginTop: '10px' }}>Resetting password. Please wait...</p>
//  <div className='w-[70%] my-[6rem]'><Bigloader 
//    /></div>
//    </div>}
//  </div>
//   {loginModals && <div style={modal}><Resetpasswordsuccessful closeModal={closeLoginModal}/></div>}
//   {resetPasswordModals && <div style={modal}><Resetpasswordlinkexpired closeModal={closeResetPasswordModal}/></div>}
//   <div><Footer/></div>
//  </div>
//       </div>
//        )
    
//       }

export const Resetpassword = () => {
  const mainBG = {
    backgroundImage: 'url("https://res.cloudinary.com/dneejvhch/image/upload/v1708949347/Campusbuy/Rectangle_308_zipoy3.png")',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height: '100%',
  };

  const modal = {
    position: 'fixed',
    top: '10%',
    right: '5%',
    zIndex: '4000',
    width: '100%',
  };

  const [passwordVisibility, setPasswordVisibility] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginModals, setLoginModals] = useState(false);
  const [unexistingUserModals, setUnexistingUserModals] = useState(false);
  const [unauthorizedModals, setUnauthorizedModals] = useState(false);
  const [emailValidation, setEmailValidation] = useState(false);
  const [passwordValidation, setPasswordValidation] = useState(false);
  const FINDUSER_API_KEY = 'https://campusbuy.onrender.com/finduser';
  const RESETPASSWORD_API_KEY = 'https://campusbuy.onrender.com/resetpassword';
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const LOGIN_API_KEY = 'https://campusbuy.onrender.com/login';

  const showPassword = () => setPasswordVisibility(true);
  const hidePassword = () => setPasswordVisibility(false);

  const togglePassword = () => {
    if (passwordVisibility) {
      hidePassword();
    } else {
      showPassword();
    }
  };

  const renderComponent = () => {
    return passwordVisibility ? <MdOutlineVisibilityOff /> : <MdOutlineVisibility />;
  };

  const handleEmailValidation = () => setEmailValidation(true);
  const handlePasswordValidation = () => setPasswordValidation(true);
  const closeEmailValidation = () => setEmailValidation(false);
  const closePasswordValidation = () => setPasswordValidation(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'email') {
      if (!value.includes('@')) {
        handleEmailValidation();
      } else {
        closeEmailValidation();
      }
    }

    if (name === 'password') {
      const passwordPattern = /^[a-zA-Z0-9]*$/;
      if (!passwordPattern.test(value) || value.length < 8) {
        handlePasswordValidation();
      } else {
        closePasswordValidation();
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userResponse = await axios.post(FINDUSER_API_KEY, formData);
      const user = userResponse.data;
      const { resetToken } = user;

      if (!resetToken) throw new Error('Password reset token not found');

      const response = await axios.put(`${RESETPASSWORD_API_KEY}/${resetToken}`, formData);
      if (response) {
        setLoginModals(true);
        setTimeout(() => {
          setLoginModals(false);
          navigate('/signin');
        }, 5000);
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          setUnauthorizedModals(true);
          setTimeout(() => setUnauthorizedModals(false), 3000);
        } else {
          alert('Connection error. Please refresh your network.');
        }
      } else {
        alert('Connection error. Please refresh your network.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="" style={mainBG}>
      <Secondheader />
      <div className="max-lg:hidden w-[100%]">
        <div className="flex justify-between">
          <div className="bg-[#0C0908] w-[50%] py-[1rem] px-[2rem] text-white mt-[10rem]">
            <div className='flex justify-end items-center my-4 mr-[6rem] gap-20'>
              <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={60} alt='logo'/></NavLink>
              <p className=' text-[12px] text-center'>Don't have an account? <NavLink to='/signup'><strong>Sign up</strong></NavLink></p>
            </div>
            <div className="text-center m-1">
              <h1 className="text-xl m-2"><strong>Welcome to Campusify</strong></h1>
              <p className="text-sm">Sign in today and unlock a world of possibilities. Your adventure begins here.</p>
            </div>
            <form onSubmit={handleLogin} className="flex flex-col gap-2 mt-4">
              <div className='flex flex-col gap-2 m-2 p-2'>
                <label>Email Address</label>
                <input
                  type='text'
                  placeholder='Email Address'
                  value={formData.email}
                  name='email'
                  className="p-2 w-full rounded signup-border bg-[#F6BD63] text-black"
                  onChange={handleChange}
                />
                {emailValidation && <strong className='text-sm mx-2 text-[#8B0000]'>Invalid email address!</strong>}
              </div>

              <div className='flex flex-col gap-2 m-2 p-2'>
                <label>Password</label>
                <div className="relative">
                  <input
                    type={passwordVisibility ? "text" : "password"}
                    placeholder='Password'
                    value={formData.password}
                    name='password'
                    className="p-2 w-full rounded signup-border bg-[#F6BD63] text-black"
                    onChange={handleChange}
                  />
                  <div style={{ left: "85%", top: "40%" }} className='absolute text-black' onClick={togglePassword}>
                    {renderComponent()}
                  </div>
                </div>
                {passwordValidation && <strong className='text-sm mx-2 text-[#8B0000]'>Password must be more than 8 characters and contain only letters and digits.</strong>}
              </div>

              <NavLink to="/forgotpassword" className="text-xs">Forgot Password?</NavLink>

              <button
                type="submit"
                className="p-2 bg-black border-2 border-[#FFD700] text-[#FFB04A] w-full rounded mt-2"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="w-[50%] text-center p-2">
            <div className="text-white mt-[8rem]">
              <h1 className="text-2xl m-4"><strong>Campusify</strong></h1>
              <p className="my-2">For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc.</p>
            </div>
            <img
              src="https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png"
              alt="model"
            />
          </div>
        </div>
      </div>
      <div className='hidden max-lg:block w-full'>
        <div className='bg-[#0C0908] w-full py-4 px-4 text-white'>
          <div className='flex justify-between items-center mb-4 mt-[4rem]'>
            <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1725437388/Campusbuy/CC_20240904_090628_xz8yqx.png' width={50} alt='logo'/></NavLink>
            <p className='text-[10px] text-center'>Don't have an account? <NavLink to='/signup'><strong className='text-[#F6BD63]'>Sign up</strong></NavLink></p>
          </div>
          
          <div className="text-center mb-4">
            <h1 className="text-lg m-2"><strong>Welcome to Campusify</strong></h1>
            <p className="text-xs">Sign in today and unlock a world of possibilities. Your adventure begins here.</p>
          </div>
          <div className='text-center my-4'>
          <img
            src="https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png"
            alt="model"
            className='mx-auto'
          />
          <div className="text-white mt-4">
            <h1 className="text-lg m-2"><strong>Campusify</strong></h1>
            <p className="text-xs my-2">For all your campus needs; Utensils, Mattresses, Textbooks, Stationeries, Gadgets etc.</p>
          </div>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-2">
            <div className='flex flex-col gap-1 m-2 p-2'>
              <label className='text-xs font-bold'>Email Address</label>
              <input
                type='text'
                placeholder='Email Address'
                value={formData.email}
                name='email'
                className="p-2 rounded bg-[#F6BD63] text-black"
                onChange={handleChange}
              />
              {emailValidation && <strong className='text-xs mx-2 text-[#8B0000]'>Invalid email address!</strong>}
            </div>

            <div className='flex flex-col gap-1 m-2 p-2'>
              <label className='text-xs font-bold'>Password</label>
              <div className="relative">
                <input
                  type={passwordVisibility ? "text" : "password"}
                  placeholder='Password'
                  value={formData.password}
                  name='password'
                  className="p-2 w-full rounded bg-[#F6BD63] text-black"
                  onChange={handleChange}
                />
                <div style={{ left: "85%", top: "40%" }} className='absolute text-black' onClick={togglePassword}>
                  {renderComponent()}
                </div>
              </div>
              {passwordValidation && <strong className='text-xs mx-2 text-[#8B0000]'>Password must be more than 8 characters and contain only letters and digits.</strong>}
            </div>

            <NavLink to="/forgotpassword" className="text-[10px]">Forgot Password?</NavLink>

            <button
              type="submit"
              className="p-2 bg-black border-2 border-[#FFD700] text-[#FFB04A] w-full rounded mt-2"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* Modals */}
      <div  style={{position: "fixed", top: "50%", left:"50%"}}>
   {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
   <p style={{ color: 'white', marginTop: '10px' }}>Resetting password. Please wait...</p>
  <div className='w-[70%] my-[6rem]'><Bigloader 
    /></div>
    </div>}
  </div>
   {loginModals && <div style={modal}><Resetpasswordsuccessful closeModal={()=>{setLoginModals(false)}}/></div>}
   {unauthorizedModals && <div style={modal}><Resetpasswordlinkexpired closeModal={()=>{setUnauthorizedModals(false)}}/></div>}
   <div><Footer/></div>
    </div>
  );
};

