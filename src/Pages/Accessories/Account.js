import React, { useState, useEffect } from 'react';
import { universities, states } from '../../Constants/Universities'; 
import { useNavigate, useParams } from 'react-router-dom'; 
import Select from 'react-select';
import { ColorRing  } from 'react-loader-spinner'
import axios from 'axios';
import { Tokenerrormodal } from '../../Modals/Forms';
import { MdAccountCircle } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";



const Account = () => {
const navigate = useNavigate();

const [signin, setSignin] = useState(false);
const [loading, setLoading] = useState(false);
const [selectedOption, setSelectedOption] = useState(null);
const storedUserData = JSON.parse(localStorage.getItem('userData'));  
const updateUserData = JSON.parse(localStorage.getItem('updateUserData'));  




  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
  };
  
  const openSignin = ()=>{
    setSignin(true)
  }
  const closeSignin = ()=>{
    setSignin(false)
  }
  const openLoading = ()=>{
    setLoading(true)
  }
  const closeLoading = ()=>{
    setLoading(false)
  }


  const GET_ACCOUNT_API_KEY= `https://campusbuy.onrender.com/getuser/${storedUserData.id}`;  
  const UPDATE_ACCOUNT_API_KEY = `https://campusbuy.onrender.com/updateuser/${storedUserData.id}`
  const UPDATE_AVATAR_API_KEY = `https://campusbuy.onrender.com/uploaduserimage/${storedUserData.id}`
  const DELETE_USER_API_KEY = `https://campusbuy.onrender.com/deleteuser/${storedUserData.id}`

  useEffect(() => {
    const getAccount = async () => {
      try {
        const response = await axiosInstance.get(GET_ACCOUNT_API_KEY);
        console.log(response.data);
        await localStorage.setItem("usercard", JSON.stringify(response.data));
      } catch (error) {
        console.error('Error getting your account:', error);
        // Handle error as needed
      }
    };
  
    getAccount(); // Invoking the getAccount function when the component mounts
  }, []);
  
  

   const Signout= async() => {
    try{
     await localStorage.removeItem('userData');
     await localStorage.removeItem('wishlistcard');
     await localStorage.removeItem('notificationscard');
     await localStorage.removeItem('yourproductscard');
     await localStorage.removeItem('callbackcard');
     await localStorage.removeItem('usercard');
     
      navigate('/');
}catch (error){
      console.error('Error signing out Account:', error);
    }
    
  }

  const { id } = useParams();



  // Create an Axios instance with default headers
  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
    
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
  
 const handleAvatarChange = async (e) => {
    e.preventDefault();
    const file = e.target.files[0];
      try {
       
        const formData = new FormData();
        formData.append('images', file);
    
        const response = await axiosInstance.put(UPDATE_AVATAR_API_KEY,  formData)
    
        // Log the parsed user data
        console.log(response.data);
        await localStorage.setItem("updateUserData", JSON.stringify(response.data));

  
      } catch (error) {
        // Handle error
        alert('Invalid image format or network issues');
        console.error('Error updating avatar:', error);
      } 
    
    
  };




  const updateUser = async (e) => {
    e.preventDefault();
    try {
      openLoading();
      const formData = new FormData(e.target);
      const userData = {};
      formData.forEach((value, key) => {
        userData[key] = value;
      });
  
      const response = await axiosInstance.put(UPDATE_ACCOUNT_API_KEY, userData);
  
      // Log the parsed user data
      console.log(response.data);
  
    } catch (error){
      if(error.response){
        if (error.response.status === 403) {
            openSignin(true);
            setTimeout(() => {
              closeSignin();
              navigate('/signin')
            }, 3000);
          }else if(error.response.status === 404) {
            alert('User not found. please signin');
          }
          else {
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
  
  const deleteAccount = async()=> {
    try {
        openLoading();
        const response = await axiosInstance.delete(DELETE_USER_API_KEY)
        console.log(response)
        navigate("/");
        localStorage.removeItem('userData');
        
    } catch (error){
      if(error.response){
        if (error.response.status === 403) {
            openSignin(true);
            setTimeout(() => {
              closeSignin();
              navigate('/signin')
            }, 3000);
          }else if(error.response.status === 404) {
            alert('User not found. please signin');
          }else {
      console.error('Error creating your product:', error);
    // Handle error as needed
          }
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


  return (
    <div className=' w-full '>
      <div className='max-lg:hidden '>
     <div>
    <div className="flex justify-center relative">
  {updateUserData && updateUserData.image && updateUserData.image[0] ? (
    <>
      <img src={updateUserData.image[0]} alt="Avatar" className="w-[20%] h-[15%]" />
      
    </>
  ) :storedUserData && storedUserData.image && storedUserData.image[0] ? (
    <>
      <img src={storedUserData.image[0]} alt="Avatar" className="w-[20%] h-[15%]" />
      
    </>
  ) : (
    <>
      <MdAccountCircle className="w-[20%] h-[15%]" />
      <MdModeEdit
        className="mb-2 mr-2 w-[20%] h-[20%]"
        style={{ color: 'orange', zIndex: 500, position: 'absolute', bottom: '3%', right: '35%' }}
      />
    </>
  )}
</div>

     
      <input
  type="file"
  name="image"
  accept="image/*"
  onChange={handleAvatarChange}
/>

</div>

    <div><form onSubmit={updateUser} className='flex flex-col gap-4 m-2 p-2 border border-gray-400 rounded-[10px]  max-lg:m-0 max-lg:p-0'>
      <input type='text' placeholder='Firstname' name='firstname' className='p-2 m-2  border border-gray-400'/>
      <input type='text' placeholder='Lastname' name='lastname' className='p-2 m-2  border border-gray-400'/>
      <input type='text' placeholder='Email address' name='email' className='p-2 m-2  border border-gray-400'/>
      <input type='text' placeholder='Main Phone Number' name='mobile' className='p-2 m-2  border border-gray-400'/>
      <input type='text' placeholder='Second Phone Number' name='mobile2' className='p-2 m-2  border border-gray-400'/>
      <input type='text' name='password' placeholder='Password' className='p-2 m-2  w-full inline-block border border-gray-400'/>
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
        placeholder="Search for your School..."
        isClearable
      />
</div>
<div className="w-[100%]">
      <Select
        name='state'
        className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
        options={states.map((state) => ({
          value: state.title,
          label: state.title,
        }))}
        required
        placeholder="What state is your School"
        isClearable
      />
    </div>
<div className="input-group mb-3">
        <Select
        name='sex' 
          className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
          options={sexOptions}
          placeholder='Select Gender'
          isClearable
        />
      </div>
</div>

<div><button className='p-2 m-2 btn-success border rounded-md  max-lg:m-0 max-lg:p-0'>Save Changes</button></div>
      </form></div>
      <div className='flex justify-between m-2 p-2  max-lg:m-0 max-lg:p-0'><button onClick={Signout} className='p-2 m-2 btn-danger rounded-md'>Logout</button>
      <button onClick={deleteAccount} className='p-2 m-2  max-lg:m-0 max-lg:p-0 btn-danger rounded-md border'>Delete Account</button></div>
      <div className='  border p-4'>{signin && <Tokenerrormodal/>}</div>
      <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'><ColorRing 
  visible={true}
  height="80"
  width="80"
  ariaLabel="loading..."
  wrapperStyle={{}}
  wrapperClass="color-ring-wrapper"
  colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#849b87']}
  />
    <p style={{ color: 'white', marginTop: '10px' }}>Please wait...</p>
  </div>}
</div>
      </div>



      <div className='hidden max-lg:block w-[100%] text-[10px] my-2'>
      <div>
      <div className="flex justify-center relative">
  {updateUserData && updateUserData.image && updateUserData.image[0] ? (
    <>
      <img src={updateUserData.image[0]} alt="Avatar" className="w-[20%] h-[15%]" />
      
    </>
  ) :storedUserData && storedUserData.image && storedUserData.image[0] ? (
    <>
      <img src={storedUserData.image[0]} alt="Avatar" className="w-[20%] h-[15%]" />
      
    </>
  ) : (
    <>
      <MdAccountCircle className="w-[20%] h-[15%]" />
      <MdModeEdit
        className="mb-2 mr-2 w-[20%] h-[20%]"
        style={{ color: 'orange', zIndex: 500, position: 'absolute', bottom: '3%', right: '35%' }}
      />
    </>
  )}
</div>
      <input
  type="file"
  name="image"
  accept="image/*"
  onChange={handleAvatarChange}
/>

</div>

    <div className='w-full'><form onSubmit={updateUser} className='flex flex-col gap-4 m-2 p-2 border border-gray-400 rounded-[10px]  max-lg:m-0 max-lg:p-0'>
      <input type='text' placeholder='Firstname' name='firstname' className='p-2   border border-gray-400'/>
      <input type='text' placeholder='Lastname' name='lastname' className='p-2   border border-gray-400'/>
      <input type='text' placeholder='Email address' name='email' className='p-2   border border-gray-400'/>
      <input type='text' placeholder='Main Phone Number' name='mobile' className='p-2   border border-gray-400'/>
      <input type='text' placeholder='Second Phone Number' name='mobile2' className='p-2   border border-gray-400'/>
      <input type='text' name='password' placeholder='Password' className='p-2   w-full inline-block border border-gray-400'/>
      <div>
      <div className="w-[100%]">
      <Select           
      name='university' 
      className="form-control   border  border-gray-400"
        value={selectedOption}
        onChange={handleChange}
        options={universities.map((university) => ({
          value: university.title,
          label: university.title,
        }))}
        placeholder="Search for your School..."
        isClearable
      />
</div>
<div className="input-group mb-3">
        <Select
        name='sex' 
          className="form-control  border  border-gray-400"
          options={sexOptions}
          placeholder='Select Gender'
          isClearable
        />
      </div>
</div>

<div><button className='p-1  btn-success border rounded-md  '>Save Changes</button></div>
      </form></div>
      <div className='flex justify-between  p-2  '><button  onClick={Signout} className='p-1 text-[10px] btn-danger rounded-md'>Logout</button>
      <button onClick={deleteAccount}  className='p-1   btn-danger rounded-md border text-[10px]'>Delete Account</button></div>
      </div>
      <div className='  border p-4'>{signin && <Tokenerrormodal/>}</div>
      <div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center'><ColorRing 
  visible={true}
  height="80"
  width="80"
  ariaLabel="loading..."
  wrapperStyle={{}}
  wrapperClass="color-ring-wrapper"
  colors={['#e15b64', '#f47e60', '#f8b26a', '#abbd81', '#849b87']}
  />
    <p style={{ color: 'white', marginTop: '10px' }}>Please wait...</p>
  </div>}
</div>
    </div>
  )
}

export default Account





