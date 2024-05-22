import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import { NavLink, Link} from 'react-router-dom';
import {Firstheader} from '../Components/Subheaders';
import { universities, states } from '../Constants/Universities';
import {Minifooter} from '../Components/Subheaders';
import { ColorRing  } from 'react-loader-spinner';
import {Helmet} from 'react-helmet';
import { MdOutlineVisibility } from "react-icons/md";
import { MdOutlineVisibilityOff } from "react-icons/md";
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import { Pageloader } from '../Modals/Loaders';
import { Existingusermodal, Signedinmodal,Unauthorizedpasswordmodal, Unexistingusermodal,
         Forgotpasswordmodal, Passwordupdated, Resetpasswordexpired } from '../Modals/Forms';
        

export const Signup = ()=> {

const navigate = useNavigate();
const [createAccountModals, setCreateAccountModals] = useState(false);
const [createAccountErrorModals, setCreateAccountErrorModals] = useState(false);
const [loading, setLoading] = useState(false); // Add loading state
const CREATE_USER_API_KEY = 'https://campusbuy.onrender.com/createuser';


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
const openLoading = () => {
    setLoading(true);
};
const closeLoading = () => {
    setLoading(false);
};

const [selectedOption, setSelectedOption] = useState(null);

const handleChange = (selectedOption) => {
  setSelectedOption(selectedOption);
};


const [passwordVisibility, setPasswordVisibility] = useState(false);

const showPassword =()=> {
   setPasswordVisibility(true)
  }

  const hidepassword = ()=> {
    setPasswordVisibility(false)
    }

    const togglePassword =()=>{
      if (passwordVisibility === false){
        showPassword()
      }else{
        hidepassword()
      
      }
    }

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




const createAccount = async (e) => {
    e.preventDefault();
    try {
      openLoading(); // Set loading to true when starting the request
      // Check if any required field is empty
      const requiredFields = ['firstname', 'lastname', 'email', 'password', 'mobile', 'mobile2', 'university', 'sex', 'address'];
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
  
      const response = await axios.post(CREATE_USER_API_KEY, userData);
      if (response.data) {
        localStorage.setItem('userData', JSON.stringify(response.data));
        const parsedUserData = JSON.parse(localStorage.getItem('userData'));
  
        console.log(parsedUserData);

        setTimeout(() => {
          localStorage.removeItem('userData');
          console.log('userData cleared after 24 hours');
        }, 24 * 60 * 60 * 1000);

        openCreateAccountModal();
        e.target.reset();
  
        setTimeout(() => {
          closeCreateAccountModal();
          navigate('/home');
        }, 3000);
      } 
    } catch (error) {
        if(error.response){
            if (error.response.status === 400) {
                openCreateAccountErrorModal(true);
                setTimeout(() => {
                  closeCreateAccountErrorModal();
                }, 3000);
              }else {
                alert('Connection error. Please refresh your network');
              }
        }else{
            alert('Connection error. Please refresh your network');
              console.error('Error creating Account:', error);
        }
        
    
    }finally {
      closeLoading(); // Set loading to false after the request (whether success or failure)
    }
  };
  


const sexOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'preferNotToSay', label: 'Prefer not to say' },
  ];




console.log(localStorage.getItem('userData'))

return(
<div className='w-[100%] mb-[4rem]'>
<Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/signup" />
  <meta property="og:title" content="Homepage: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
  {/* Add other Open Graph meta tags like og:site_name */}

    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/signup" />
    <meta property="og:type" content="website" />

    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>

<div className='max-lg:hidden'>
<div className='text-black mt-3  '><Firstheader/></div>
<div className='flex justify-between items-center p-2'>
<div className='flex items-center  max-lg:flex-col'>
  <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
<h2><strong className='text-[#363D94] text-xl'>Campusify</strong></h2>
</div>
<div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>

</div>

<div className='flex flex-col gap-4 justify-center items-center'>
<div className='text-center'>
<h1 className='text-4xl text-bold my-3'>Welcome</h1>
<div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

<p>Create account <strong>or</strong><NavLink to='/signin' className='underline text-blue-500'>Sign in to your Account</NavLink></p>
</div>
<div className='w-[50%] max-lg:w-[100%]'>
<form onSubmit={createAccount} className='p-2 border border-gray-400 w-full flex flex-col gap-5'>
  <div className='flex justify-between'>
    <label htmlFor='Firstname'> Firstname</label>
    <input type='text' name='firstname' className='p-2 border w-[60%] border-gray-400' required placeholder='Firstname'/>
  </div>
  <div className='flex justify-between'>
    <label htmlFor='Lastname'> Lastname</label>
    <input type='text' name='lastname' className='p-2 border w-[60%] border-gray-400' required placeholder='Lastname'/>
  </div>
  <div className='flex justify-between'>
    <label htmlFor='Email Address'> Email Address</label>
    <input type='text' name='email' className='p-2 border w-[60%] border-gray-400' required placeholder='Email Address'/>
  </div>
  <div className='flex justify-between '>
    <label htmlFor='Password'> Password</label>
    <div className='relative w-[60%]  border-gray-400 '>
    <input type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] border border-gray-400' required placeholder='Password'/>
    <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
    </div>
  </div>
  <div className='flex justify-between'>
    <label htmlFor='Phone Number'> Phone Number</label>
    <input type='text' name='mobile' className='p-2 w-[60%] border border-gray-400' required placeholder='Phone Number'/>
  </div>
  <div className='flex justify-between'>
    <label htmlFor='Phone Number 2'> Phone Number 2</label>
    <input type='text' name='mobile2' className='p-2 w-[60%] border border-gray-400' required placeholder='Phone Number2'/>
  </div>
  <div className='flex justify-between'>
    <div className="w-[100%]">
      <Select
        name='university'
        className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
        value={selectedOption}
        onChange={handleChange}
        options={universities.map((university) => ({
          value: university.title,
          label: university.title,
        }))}
        required
        placeholder="Search for your School..."
        isClearable
      />
    </div>
    
    <div className="input-group mb-3">
      <Select
        name='sex'
        className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
        options={sexOptions}
        required
        placeholder='Select Gender'
        isClearable
      />
    </div>
  </div>
  <div className='flex justify-between'>
    <label htmlFor='Address'> Address</label>
    <input type='text' name='address' className='p-2 w-[60%] border border-gray-400' required placeholder='Address'/>
  </div>

  <button type="submit" className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
</form>

</div>
</div>
<div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait. Creating Account...</p>
<div className='w-[40%]'><Pageloader 
  /></div>
  </div>}
</div>
<div className='  border p-4'>{createAccountModals && <Signedinmodal/>}</div>
<div className='  border p-4'>{createAccountErrorModals && <Existingusermodal/>}</div></div>


<div className='hidden max-lg:block'>
<div className='flex justify-between items-center p-2'>
<div className='flex items-center  max-lg:flex-col'>
  <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={45} alt='logo'/></NavLink>
<h2><strong className='text-[#363D94] text-lg'>Campusify</strong></h2>
</div>
<div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>

</div>

<div className='flex flex-col gap-4 justify-center items-center'>
<div className='text-center'>
<h1 className='text-2xl text-bold my-3'>Welcome</h1>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

<p className=' text-[12px]'>Create an account <strong>or</strong><NavLink to='/signin' className='underline text-blue-500'>Sign in to your Account</NavLink></p>
</div>
<div className='w-[100%] p-4 text-[12px]'>
<form onSubmit={createAccount} className='p-2 border border-gray-400  w-full flex flex-col gap-5'>
    <div className='flex justify-between'>
        <label htmlFor='Firstname'> Firstname</label>
        <input type='text' name='firstname' className='p-2 border w-[60%] border-gray-400' required='true' placeholder='Firstname'/>
    </div>
    <div className='flex justify-between'>
        <label htmlFor='Lastname'> Lastname</label>
        <input type='text' name='lastname' className='p-2 border w-[60%] border-gray-400' required='true' placeholder='Lastname'/>
    </div>
    <div className='flex justify-between'>
        <label htmlFor='Email Address'> Email Address</label>
        <input type='text' name='email' className='p-2 border w-[60%] border-gray-400' required='true' placeholder='Email Address'/>
    </div>
    <div className='flex justify-between '>
    <label htmlFor='Password'> Password</label>
    <div className='relative w-[60%]  border-gray-400 '>
    <input type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] border border-gray-400' required placeholder='Password'/>
    <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
    </div>
  </div>
    <div className='flex justify-between'>
        <label htmlFor='Phone Number'> Phone Number</label>
        <input type='text' name='mobile' className='p-2 w-[60%] border border-gray-400' required='true' placeholder='Phone Number'/>
    </div>
    <div className='flex justify-between'>
        <label htmlFor='Phone Number 2'> Phone Number 2</label>
        <input type='text' name='mobile2' className='p-2 w-[60%] border border-gray-400' required='true' placeholder='Phone Number2'/>
    </div>
    <div>
      <div className="w-[100%]">
      <Select           
      name='university' 
      className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
        value={selectedOption}
        onChange={handleChange}
        options={universities.map((university) => ({
          value: university.title,
          label: university.title,
        }))}
        required='true' placeholder="Search for your School..."
        isClearable
      />
</div>

<div className="input-group mb-3">
        <Select
        name='sex' 
          className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
          options={sexOptions}
          required='true' placeholder='Select Gender'
          isClearable
        />
      </div>
</div>
    <div className='flex justify-between'>
        <label htmlFor='Address'> Address</label>
        <input type='text' name='address' className='p-2 w-[60%] border border-gray-400' required='true' placeholder='Address'/>
    </div>
    
    <button type="submit" className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
</form>

</div>
</div>
<div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center my-[6rem] py-[6rem]'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait. Creating Account...</p>
<div className='w-[70%]'><Pageloader 
  /></div>
  </div>}
</div>
<div><Minifooter/></div>
<div className='  border p-4'>{createAccountModals && <Signedinmodal/>}</div>
<div className='  border p-4'>{createAccountErrorModals && <Existingusermodal/>}</div>
</div>
</div>
)
}


export const Signin = ()=> {

const [passwordVisibility, setPasswordVisibility] = useState(false);

const showPassword =() =>{
   setPasswordVisibility(true)
  }
  
  const hidepassword = ()=> {
  setPasswordVisibility(false)
  }

  const togglePassword =()=>{
      if (passwordVisibility === false){
        showPassword()
      }else{
        hidepassword()
      
      }
    }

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

  const [loading, setLoading] = useState(false); // Add loading state
 const [activeTip, setActiveTip] = useState(null);




const closeTips = () => {
    setActiveTip(false);
};

const openLoading = () => {
    setLoading(true);
};
const closeLoading = () => {
    setLoading(false);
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



const navigate = useNavigate();
const [loginModals, setLoginModals] = useState(false);
const [unexistingUserModals, setUnexistingUserModals] = useState(false);
const [unauthorizedModals, setUnauthorizedModals] = useState(false);
const LOGIN_API_KEY = 'https://campusbuy.onrender.com/login'

const openLoginModal = () => {
    setLoginModals(true);
};
const closeLoginModal = () => {
    setLoginModals(false);
};
const openUnexistingUserModal = () => {
    setUnexistingUserModals(true);
};
const closeUnexistingUserModal = () => {
    setUnexistingUserModals(false);
};
const openUnauthorizedmodal = () => {
    setUnauthorizedModals(true);
};
const closeUnauthorizedmodal = () => {
    setUnauthorizedModals(false);
};

const Login = async (e) => {
    e.preventDefault();
    try {
      openLoading();
      // Check if any required field is empty
      const requiredFields = ['email', 'password'];
      const formData = new FormData(e.target);
      let hasEmptyField = false;
  console.log('clicked!')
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
  
      const response = await axios.post(LOGIN_API_KEY, userData);
      console.log(response.status)
       if (response.data) {
        localStorage.setItem('userData', JSON.stringify(response.data));
        const parsedUserData = JSON.parse(localStorage.getItem('userData'));
        // Log the parsed user data
        console.log(parsedUserData);
        setTimeout(() => {
          localStorage.removeItem('userData');
          console.log('userData cleared after 24 hours');
        }, 24 * 60 * 60 * 1000);
        
        await openLoginModal();
        // Clear the form
        e.target.reset();
  
        // Close the modal after 3 seconds
        setTimeout(() => {
          closeLoginModal();
          // Navigate to '/home' after the modal is closed
          navigate('/home');
        }, 3000);
      } 
    } catch (error) {
        if (error.response) {
          if (error.response.status === 403) {
            openUnexistingUserModal(true);
            setTimeout(() => {
              closeUnexistingUserModal();
              navigate('/signup');
            }, 4000);
          } else if (error.response.status === 401) {
            openUnauthorizedmodal(true);
            setTimeout(() => {
              closeUnauthorizedmodal();
            }, 9000);
          } else {
            alert('Connection error. Please refresh your network');
          }
        } else {
          alert('Connection error. Please refresh your network');
          console.error('Unexpected error:', error);
        }
      }finally {
        closeLoading(); // Set loading to false after the request (whether success or failure)
      }
    };



   return(
    <div className='w-[100%]'>
      <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/signin" />
  <meta property="og:title" content="Homepage: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
  {/* Add other Open Graph meta tags like og:site_name */}

    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/signin" />
    <meta property="og:type" content="website" />

    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>
        <div className='max-lg:hidden'>
        <div className='text-black mt-3 '><Firstheader/></div>
        <div className='flex justify-between items-center p-2'>
        <div className='flex  items-center max-lg:flex-col'>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-xl'>Campusify</strong></h2>
        </div>
        <div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>
    
        </div>
    
        <div className='flex flex-col gap-4 justify-center items-center'>
        <div className='text-center'>
        <h1 className='text-4xl text-bold my-3'>Welcome</h1>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

        <p>Sign in to your Account <strong>or</strong><NavLink  to= '/signup' className='underline text-blue-500'>Create an Account</NavLink></p>
        </div>
       <div className='w-[50%] max-lg:w-[100%]'>
       <form onSubmit={Login} className='p-2 border border-gray-400  w-full flex flex-col gap-5'>
            <div className='flex justify-between'>
                <label htmlFor='Email Address'> Email Address</label>
                <input type='text' name='email' required className='p-2 border w-[60%] border-gray-400' placeholder='Email Address'/>
            </div>
            <div className='flex justify-between '>
    <label htmlFor='Password'> Password</label>
    <div className='relative w-[60%]  border-gray-400 '>
    <input type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] border border-gray-400' required placeholder='Password'/>
    <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
    </div>
  </div>
            
            <button type='submit' className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
        </form>
        <NavLink to='/forgotpassword' className='underline text-blue-500'>Forgot Password ?</NavLink>
       </div>
        <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait. Logging in...</p>
<div className='w-[40%]'><Pageloader 
  /></div>
  </div>}
</div>
        </div>
        <div className=' border p-4'>{loginModals && <Signedinmodal/>}</div>
        <div className=' border p-4'>{unauthorizedModals && <Unauthorizedpasswordmodal/>}</div>
        <div className=' border p-4'>{unexistingUserModals && <Unexistingusermodal/>}</div>

        </div>

         
        <div className='hidden max-lg:block'>
        <div className='flex justify-between items-center p-2'>
        <div className='flex  items-center max-lg:flex-col'>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={45} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-lg'>Campusify</strong></h2>
        </div>
        <div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>
    
        </div>
    
        <div className='flex flex-col gap-4 justify-center items-center'>
        <div className='text-center'>
        <h1 className='text-4xl text-bold my-3'>Welcome</h1>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

        <p className=' text-[10px]'>Sign in to your Account <strong>or</strong> <NavLink  to= '/signup' className='underline text-blue-500'>Create an Account</NavLink></p>
        </div>

       <div className='w-[100%] p-4 text-[12px]'>
       <form onSubmit={Login} className='p-2 border border-gray-400  w-full flex flex-col gap-5'>
            <div className='flex justify-between'>
                <label htmlFor='Email Address'> Email Address</label>
                <input type='text' name='email'  className='p-2 border w-[60%] border-gray-400' placeholder='Email Address'/>
            </div>
            <div className='flex justify-between '>
    <label htmlFor='Password'> Password</label>
    <div className='relative w-[60%]  border-gray-400 '>
    <input type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] border border-gray-400' required placeholder='Password'/>
    <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
    </div>
  </div>
            
            <button type='submit' className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
        </form>
        <NavLink to='/forgotpassword' className='underline text-blue-500'>Forgot Password ?</NavLink>
       </div>
        </div>
        <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center my-[6rem] py-[6rem]'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait. Logging in...</p>
<div className='w-[70%] '><Pageloader 
  /></div>
  </div>}
</div>
        <div><Minifooter/></div>
        <div className=' border p-4'>{loginModals && <Signedinmodal/>}</div>
        <div className=' border p-4'>{unauthorizedModals && <Unauthorizedpasswordmodal/>}</div>
        <div className=' border p-4'>{unexistingUserModals && <Unexistingusermodal/>}</div>
        </div>
    </div>
   )

}

export const Forgotpassword = ()=> {


const [loading, setLoading] = useState(false); // Add loading state


 const [activeTip, setActiveTip] = useState(null);




const closeTips = () => {
    setActiveTip(false);
};

const openLoading = () => {
    setLoading(true);
};
const closeLoading = () => {
    setLoading(false);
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


  const [forgotPasswordModal, setForgotPasswordModal] = useState(false);
    const [unexistingUserModals, setUnexistingUserModals] = useState(false);
    const navigate = useNavigate();

const openUnexistingUserModal = () => {
    setUnexistingUserModals(true);
};
const closeUnexistingUserModal = () => {
    setUnexistingUserModals(false);
};

    const openForgotPasswordModal=()=>{
        setForgotPasswordModal(true);
    }
    const closeForgotPasswordModal=()=>{
        setForgotPasswordModal(false);
    }

    const FORGOT_PASSWORD_API_KEY = 'https://campusbuy.onrender.com/forgotpassword'


    const forgotPassword = async (e) => {
        e.preventDefault();
        try {
          openLoading();
          const formData = new FormData(e.target);
          const userData = {};
          formData.forEach((value, key) => {
            userData[key] = value;
          });
    
          const response = await axios.post(FORGOT_PASSWORD_API_KEY, userData);
    
          if (response.data) {
            console.log(response.data);
            await openForgotPasswordModal();
            e.target.reset();
    
            setTimeout(() => {
              closeForgotPasswordModal();
            }, 3000);
          } else {
            alert({
              message: 'Connection error. Please refresh your network',
            });
          }
        } catch (error) {
        if(error.response){
          if (error.response && error.response.status === 401) {
            openUnexistingUserModal(true);
            setTimeout(() => {
              closeUnexistingUserModal();
              navigate('/signup');
            }, 4000);
          } else {
             alert('Connection error. Please refresh your network');
          }}else{
           alert('Connection error. Please refresh your network');
          
          console.error('Error resetting your password:', error);
        }}finally {
          closeLoading(); // Set loading to false after the request (whether success or failure)
        }
      };
    



    

    return(
    <div className='w-[100%]'>
      <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/forgotpassword" />
  <meta property="og:title" content="Homepage: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
  {/* Add other Open Graph meta tags like og:site_name */}

    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/forgotpassword" />
    <meta property="og:type" content="website" />

    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>
        <div className='max-lg:hidden'>
        <div className='text-black mt-3 '><Firstheader/></div>
        <div className='flex justify-between items-center p-2'>
        <div className='flex  items-center max-lg:flex-col'>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-xl'>Campusify</strong></h2>
        </div>
        <div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>
    
        </div>
    
        <div className='flex flex-col gap-4 justify-center items-center'>
        <div className='text-center'>
        <h1 className='text-4xl text-bold my-3'>Welcome</h1>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

        <p>Please input your email <strong>or</strong><NavLink  to= '/signin' className='underline text-blue-500'>Login to your Account</NavLink></p>
        </div>
       <div className='w-[50%] max-lg:w-[100%]'>
       <form onSubmit={forgotPassword} className='p-2 border border-gray-400  w-full flex flex-col gap-5'>
            <div className='flex justify-between'>
                <label htmlFor='Email Address'> Email Address</label>
                <input type='text' name='email' required className='p-2 border w-[60%] border-gray-400' placeholder='Email Address'/>
            </div>
           
            <button type='submit' className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
        </form>
       </div>
        </div>
        <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait...</p>
<div className='w-[40%]'><Pageloader 
  /></div>
  </div>}
</div>
        <div className=' border p-4'>{forgotPasswordModal && <Forgotpasswordmodal/>}</div>
        <div className=' border p-4'>{unexistingUserModals && <Unexistingusermodal/>}</div>

        </div>

         
        <div className='hidden max-lg:block'>
        <div className='flex justify-between items-center p-2'>
        <div className='flex  items-center max-lg:flex-col'>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={45} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-lg'>Campusify</strong></h2>
        </div>
        <div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>
    
        </div>
    
        <div className='flex flex-col gap-4 justify-center items-center'>
        <div className='text-center'>
        <h1 className='text-2xl text-bold my-3'>Welcome</h1>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

        <p className=' text-center text-[10px]'>Please input your email <strong>or</strong><NavLink  to= '/signin' className='underline text-blue-500'>Login to your Account</NavLink></p>
        </div>

       <div className='w-[100%] p-4 text-[12px]'>
       <form onSubmit={forgotPassword} className='p-2 border border-gray-400  w-full flex flex-col gap-5'>
            <div className='flex justify-between'>
                <label htmlFor='Email Address'> Email Address</label>
                <input type='text' name='email'  className='p-2 border w-[60%] border-gray-400' placeholder='Email Address'/>
            </div>
           
            <button type='submit' className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
        </form>
       </div>
        </div>
        <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center my-[6rem] py-[6rem]'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait...</p>
<div className='w-[70%]'><Pageloader 
  /></div>
  </div>}
</div>
        <div><Minifooter/></div>
        <div className='border p-4'>{forgotPasswordModal && <Forgotpasswordmodal/>}</div>
                <div className=' border p-4'>{unexistingUserModals && <Unexistingusermodal/>}</div>
        </div>
    </div>
   )
}

export const Resetpassword = ()=> {


const [loading, setLoading] = useState(false); // Add loading state

const [passwordVisibility, setPasswordVisibility] = useState(false);

const showPassword = ()=> {
setPasswordVisibility(true)
}

const hidepassword = ()=> {
setPasswordVisibility(false)
}

const togglePassword =()=>{
      if (passwordVisibility === false){
        showPassword()
      }else{
        hidepassword()
      
      }
    }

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



 const [activeTip, setActiveTip] = useState(null);




const closeTips = () => {
    setActiveTip(false);
};

const openLoading = () => {
    setLoading(true);
};
const closeLoading = () => {
    setLoading(false);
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



    const navigate = useNavigate();
    const [loginModals, setLoginModals] = useState(false);
    const [resetPasswordModals, setResetPasswordModals] = useState(false);
    const parsedUserData = JSON.parse(localStorage.getItem('userData'));  
    const FINDUSER_API_KEY= 'https://campusbuy.onrender.com/finduser';  
    const RESETPASSWORD_API_KEY= 'https://campusbuy.onrender.com/resetpassword';  
    const openLoginModal = () => {
        setLoginModals(true);
    };
    const closeLoginModal = () => {
        setLoginModals(false);
    };
    const openResetPasswordModal = () => {
        setResetPasswordModals(true);
    };
    const closeResetPasswordModal = () => {
        setResetPasswordModals(false);
    };
    
    console.log(parsedUserData);
    

    const Login = async (e) => {
      e.preventDefault();
      try {
          openLoading();
          const formData = new FormData(e.target);
          const userData = {};
          formData.forEach((value, key) => {
              userData[key] = value;
          });
          
          // Making a POST request to find the user
          const userResponse = await axios.post(FINDUSER_API_KEY, userData);
          
          // Extracting the passwordResetToken from the user response
          const user = userResponse.data;
          console.log(user);
          const { resetToken } = user;
          
          // Checking if passwordResetToken exists
          if (!resetToken) {
              throw new Error('Password reset token not found');
          }
  
          // Making a PUT request to reset the password
          const response = await axios.put(`${RESETPASSWORD_API_KEY}/${resetToken}`, userData);
  
          if (response) {
              console.log(response.data);
              await openLoginModal();
              e.target.reset();
  
              setTimeout(() => {
                  closeLoginModal();
                  navigate('/signin');
              }, 3000);
          }
  
      } catch (error) {
          if (error.response) {
              if (error.response && error.response.status === 401) {
                  openResetPasswordModal(true);
                  setTimeout(() => {
                      closeResetPasswordModal();
                      navigate('/forgotpassword');
                  }, 4000);
              } else {
                  alert('Connection error. Please refresh your network');
                  console.error(error);
              }
          } else {
              alert('Connection error. Please refresh your network');
              console.error('Error Resetting your Password:', error);
          }
      } finally {
          closeLoading(); // Set loading to false after the request (whether success or failure)
      }
  };
  
    
    
    
    
       return(
        <div className='w-[100%]'>
          <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/resetpassword" />
  <meta property="og:title" content="Homepage: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
  {/* Add other Open Graph meta tags like og:site_name */}

    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/resetpassword" />
    <meta property="og:type" content="website" />

    
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>
            <div className='max-lg:hidden'>
            <div className='text-black mt-3 '><Firstheader/></div>
            <div className='flex justify-between items-center p-2'>
            <div className='flex  items-center max-lg:flex-col'>
              <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
           <h2><strong className='text-[#363D94] text-xl'>Campusify</strong></h2>
            </div>
            <div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>
        
            </div>
        
            <div className='flex flex-col gap-4 justify-center items-center'>
            <div className='text-center'>
            <h1 className='text-4xl text-bold my-3'>Welcome</h1>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

            <p>Reset your Password <strong>or</strong><NavLink  to= '/signup' className='underline text-blue-500'>Create an Account</NavLink></p>
            </div>
           <div className='w-[50%] max-lg:w-[100%]'>
           <form onSubmit={Login} className='p-2 border border-gray-400  w-full flex flex-col gap-5'>
                <div className='flex justify-between'>
                    <label htmlFor='Email Address'> Email Address</label>
                    <input type='text' name='email' required className='p-2 border w-[60%] border-gray-400' placeholder='Email Address'/>
                </div>
                <div className='flex justify-between '>
    <label htmlFor='Password'> Password</label>
    <div className='relative w-[60%]  border-gray-400 '>
    <input type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] border border-gray-400' required placeholder='Password'/>
    <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
    </div>
  </div>
                
                <button type='submit' className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
            </form>
            <NavLink to='/forgotpassword' className='underline text-blue-500'>Forgot Password ?</NavLink>
           </div>
            </div>
            <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait. Resetting Password...</p>
<div className='w-[40%]'><Pageloader 
  /></div>
  </div>}
</div>
            <div><Minifooter/></div>
            <div className='ml-auto  border p-4'>{loginModals && <Passwordupdated/>}</div>
            <div className='ml-auto  border p-4'>{resetPasswordModals && <Resetpasswordexpired/>}</div>
    
            </div>
    
             
            <div className='hidden max-lg:block'>
            <div className='flex justify-between items-center p-2'>
            <div className='flex  items-center max-lg:flex-col'>
              <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={45} alt='logo'/></NavLink>
           <h2><strong className='text-[#363D94] text-lg'>Campusify</strong></h2>
            </div>
            <div className='underline text-blue-500'><Link  to='/contact'>Send us a Message</Link></div>
        
            </div>
        
            <div className='flex flex-col gap-4 justify-center items-center'>
            <div className='text-center'>
            <h1 className='text-2xl text-bold my-3'>Welcome</h1>
           <p className=' text-[12px]'>Reset your password <strong>or</strong> <NavLink  to= '/signup' className='underline text-blue-500'>Create an Account</NavLink></p>
            </div>

           <div className='w-[100%] p-4 text-[12px]'>
           <form onSubmit={Login} className='p-2 border border-gray-400  w-full flex flex-col gap-5'>
                <div className='flex justify-between'>
                    <label htmlFor='Email Address'> Email Address</label>
                    <input type='text' name='email'  className='p-2 border w-[60%] border-gray-400' placeholder='Email Address'/>
                </div>
                <div className='flex justify-between '>
    <label htmlFor='Password'> Password</label>
    <div className='relative w-[60%]  border-gray-400 '>
    <input type={passwordVisibility? "text" : "password" } name='password' className='p-2 w-[100%] border border-gray-400' required placeholder='Password'/>
    <div style={{left: "85%", top: "40%"}} className='absolute' onClick={togglePassword}>{renderComponent()}</div>
    </div>
  </div>
                
                <button type='submit' className='p-2 inline-block w-full text-white bg-[#141052]'>Submit</button>
            </form>
            <NavLink to='/forgotpassword' className='underline text-blue-500'>Forgot Password ?</NavLink>
           </div>
            </div>
            <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center my-[6rem] py-[6rem]'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait. Resetting Password...</p>
<div className='w-[70%]'><Pageloader 
  /></div>
  </div>}
</div>
            <div><Minifooter/></div>
            
            <div className='ml-auto login-modal border p-4'>{loginModals && <Passwordupdated/>}</div>
            <div className='ml-auto login-modal border p-4'>{resetPasswordModals && <Resetpasswordexpired/>}</div>            </div>
        </div>
       )
    
    }