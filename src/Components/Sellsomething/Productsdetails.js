import React, { useState, useRef } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Select from 'react-select';
import axios from 'axios';



export const Producttexts = () => {

const dispatch = useDispatch()

const sendProductTexts = (product)=> dispatch({ type:'SEND_PRODUCT_TEXTS', product : product })
const toggleProductForm = (productToggle)=> dispatch({ type:'TOGGLE_PRODUCT_FORM', productToggle : productToggle })

const moveForward = (e)=> {
    e.preventDefault();

        const formData = new FormData(e.target);
        const userData = {};
        formData.forEach((value, key) => {
            userData[key] = value;
        });
        sendProductTexts(userData);
        toggleProductForm('Productdropdowns')
        console.log(toggleProductForm)
}

    return(
    <div className='container p-4 max-lg:p-1'>
        <form onSubmit={moveForward}>
        <div className='flex flex-col gap-3 w-[100%] my-6'>
<div className="w-[100%] flex gap-2 rounded-sm  items-center pl-2">
           <label><h3><strong>Product title</strong></h3></label>
          <input name='title' className="border-2 text-black  border-gray-400 w-[90%] inline-block p-2" type="text" placeholder="Your Product Name" />
        </div>
        <div className="w-[100%] flex gap-2 rounded-sm   items-center pl-2">
            <label><strong>Product description</strong></label>
          <textarea name='description' className="border-2 text-black border-gray-400 w-[90%] inline-block p-4" type="text" placeholder="Describe your product" />
        </div>
</div>
<div className="w-[100%] flex justify-between max-lg:flex-col max-lg:gap-4  my-6  ">

<div className=" flex  gap-1">
    <label><strong>Price</strong></label>
  <input name='price' className=" text-black  border-2  rounded-sm  w-[100%]  border-gray-400 inline-block p-2" type="text" placeholder="Product Price" />
</div>

<div className=" flex  gap-1">
    <label><strong>Product Brand</strong></label>
  <input name='brand' className=" text-black  border-2  rounded-sm  w-[100%]  border-gray-400 inline-block p-2" type="text" placeholder="Product Brand" />
</div>

<div className=" flex  gap-1">
    <label><strong>Location</strong></label>
  <input name='location' className=" text-black  border-2  rounded-sm  w-[100%]  border-gray-400 inline-block p-2" type="text" placeholder="eg. Maingate" />
</div>
</div>

<div className='w-[100%] flex justify-between max-lg:flex-col my-6 max-lg:gap-4'>
<div className=" flex  gap-1">
    <label><strong>Color</strong></label>
  <input name='color' className=" text-black  border-2  rounded-sm  w-[100%]  border-gray-400 inline-block p-2" type="text" placeholder="eg. White" />
</div>
<div className=" flex  gap-1">
    <label><strong>Number of sold</strong></label>
  <input name='sold' className=" text-black rounded-sm border-2   w-[100%]  border-gray-400 inline-block p-2" type="text" placeholder="number of sold items" />
</div>
</div>

<div className="w-[100%] my-6 ">
            <label><strong className='text-xl'>Any other product Details</strong></label>
          <textarea name = 'details' className="rounded-sm border-2   text-black  w-[100%] inline-block p-4" type="text" placeholder="Every other detail about your product" />
        </div>

<div className='product-nav-buttons flex justify-center'>
    <button type='submit' className='forward-button p-3 rounded-md border bg-[#00D467]'><strong>Next</strong></button>
</div>

{/* 43BA67 */}
        </form>

    </div>
    )
    
}


export const Productdropdowns= ()=> {
  const [selectedOption, setSelectedOption] = useState(null);
  const [universitySelectedOption, setUniversitySelectedOption] = useState(null);


    const dispatch = useDispatch()
    const productFormRef = useRef();

    const sendProductDropdowns = (product)=> dispatch({ type:'SEND_PRODUCT_DROPDOWNS', product : product })
    const toggleProductForm = (productToggle)=> dispatch({ type:'TOGGLE_PRODUCT_FORM', productToggle : productToggle })
    
    const moveForward = (e)=> {
        e.preventDefault();
    
        const formData = new FormData(productFormRef.current);            
        const userData = {};
            formData.forEach((value, key) => {
                userData[key] = value;
            });
            sendProductDropdowns(userData);
            toggleProductForm('Checkout')
     console.log(toggleProductForm)
          }

    const moveBackward = ()=> {
        toggleProductForm("Producttexts")
    }

    const handleChange = (selectedOption) => {
      setSelectedOption(selectedOption);
    };
    const handleUniversityChange = (universitySelectedOption) => {
      setUniversitySelectedOption(universitySelectedOption);
    };
    
    const allUniversities= useSelector(state => state.schools.universities)
  const allCategories= useSelector(state => state.categories.categories);

    const conditionOptions = [
      { value: 'new', label: 'New' },
      { value: 'refurbished', label: 'Refurbished' },
      { value: 'used', label: 'New' },
    ];
    const personOptions = [
      { value: 'individual', label: 'Individual' },
      { value: 'store', label: 'Store' },
      { value: 'company', label: 'Company' },
    ];
    const faultOptions = [
      { value: 'none', label: 'None' },
      { value: 'minor', label: 'Minor' },
      { value: 'major', label: 'Major' },
    ];
    const stockOptions = [
      { value: '1-10', label: '1-10' },
      { value: '10-100', label: '10-100' },
      { value: '100-above', label: '100-above' },
    ];


    return(
        <div className='container my-6'>
          <form ref={productFormRef} onSubmit={moveForward}>
          <div className="w-[100%] flex justify-between my-3 max-lg:flex-col max-lg:gap-4 ">

<div className='flex m-2 p-1 items-center  border-2 rounded-sm  border-gray-400'>
<div className="input-group-prepend">
<label className="input-group-text" for="inputGroupSelect01"><strong>Category</strong></label>
</div>
<Select           
      name='category' 
      className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
        value={selectedOption}
        onChange={handleChange}
        options={allCategories.map((category) => ({
          value: category.title,
          label: category.title,
        }))}
        placeholder="Select product category..."
        isClearable
      />
</div>

<div className='flex m-2 p-1 items-center  border-2 rounded-sm  border-gray-400'>
<div className="input-group-prepend">
<label className="input-group-text" for="inputGroupSelect01"><strong>Condition</strong></label>
</div>
<Select
        name='condition' 
          className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
          options={conditionOptions}
          placeholder='Product condition'
          isClearable
        />
</div>

<div className='flex m-2 p-1 items-center  border-2 rounded-sm  border-gray-400'>
<div className="input-group-prepend">
<label className="input-group-text" for="inputGroupSelect01"><strong>Person</strong></label>
</div>
<Select
        name='person' 
          className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
          options={personOptions}
          placeholder='Seller status'
          isClearable
        />
</div>
</div>

<div className="w-[100%] flex justify-between my-3 max-lg:flex-col max-lg:gap-4">

<div className='flex m-2 p-1 items-center  border-2 rounded-sm  border-gray-400'>
<div className="input-group-prepend">
<label className="input-group-text" for="inputGroupSelect01"><strong>Number of Stock</strong></label>
</div>
<Select
        name='stock' 
          className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
          options={stockOptions}
          placeholder='Number of Stock'
          isClearable
        />
</div>



<div className='flex m-2 p-1 items-center  border-2 rounded-sm  border-gray-400'>
<div className="input-group-prepend">
<label className="input-group-text" for="inputGroupSelect01"><strong>Faults</strong></label>
</div>
<Select
        name='fault' 
          className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
          options={faultOptions}
          placeholder='Any Faults ?'
          isClearable
        />
</div>
<div className='flex m-2 p-1 items-center  border-2 rounded-sm  border-gray-400'>
<div className="input-group-prepend">
<label className="input-group-text" for="inputGroupSelect01"><strong>University</strong></label>
</div>
<Select           
      name='university' 
      className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
        value={universitySelectedOption}
        onChange={handleUniversityChange}
        options={allUniversities.map((university) => ({
          value: university.fullname,
          label: university.fullname,
        }))}
        placeholder="Search for your School..."
        isClearable
      />
</div>

</div>

<div className='flex justify-center max-lg:flex-col gap-4 my-3'>
<div className=" flex flex-col gap-1 w-[40%]  max-lg:w-[100%]">
    <label><strong>Your Name</strong></label>
  <input name='seller' className=" text-black rounded-sm border-2  w-[100%]  border-gray-400 inline-block p-2" type="text" placeholder="Add your name" />
</div>

<div className=" flex flex-col gap-1 w-[60%]  max-lg:w-[100%]">
    <label><strong>Your Location</strong></label>
  <input name='sellerLocation' className=" text-black rounded-sm border-2  border-gray-400  w-[100%] inline-block p-2" type="text" placeholder="Add your location" />
</div>

</div>


<div className="w-[100%] flex justify-between my-3">

<div className=" flex flex-col gap-1">
    <label><strong>Phone Number_1</strong></label>
  <input name='mobile' className=" text-black rounded-sm border-2   w-[100%] inline-block p-2" type="text" placeholder="Your first phone number" />
</div>

<div className=" flex flex-col gap-1">
    <label><strong>Phone Number_2</strong></label>
  <input name='mobile2' className=" text-black rounded-sm border-2   w-[100%] inline-block p-2" type="text" placeholder="Your second phone number" />
</div>
</div>

          <div className='product-nav-buttons flex justify-between'>
    <button onClick={moveBackward} className='backward-button p-3 bg-[#FF0800] rounded-md'><strong>Previous</strong></button>
    <button onClick={moveForward} className='forward-button p-3 bg-[#00D467] rounded-md'><strong>Next</strong></button>
</div>
          </form>
        </div>
    )
}


export const Checkout=()=>{

  const POST_PRODUCT_API_KEY = 'https://campusbuy.onrender.com/createproduct';

  const allTexts= useSelector(state => state.productDetails.productDetails);
  const allDropdowns= useSelector(state => state.productDropdown.productDropdown);
  const sellerInfo= useSelector(state => state.sellerDetails.sellerDetails);
  const storedUserData = JSON.parse(localStorage.getItem('userData'));  

  console.log(allTexts)
  console.log(allDropdowns)
  console.log(sellerInfo)


  // Create an Axios instance with default headers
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
  setAuthToken(storedUserData.accessToken);
  
  // Now, you can use axiosInstance for your requests with the token included in the headers
  const dispatch = useDispatch();


  const toggleProductForm = (productToggle)=> dispatch({ type:'TOGGLE_PRODUCT_FORM', productToggle : productToggle })

  const moveForward =async (e)=> {
    e.preventDefault();
    try{
      const formData = new FormData(e.target);
        const userData = {};
        formData.forEach((value, key) => {
            userData[key] = value;
        });
        const response = await axiosInstance.post(POST_PRODUCT_API_KEY, userData);
        localStorage.setItem('userData', JSON.stringify(response.data));
        const parsedUserData = JSON.parse(localStorage.getItem('userData'));

    // Log the parsed user data
    console.log(parsedUserData);
    }catch(error){
      console.error('Error Posting your Product:', error);
    }
}

const moveBackward = ()=> {
    toggleProductForm("Productdropdowns")
}


  return(
    <div className='container my-6'>
          <div className='container  flex flex-col  items-center'>
<div className='text-xl text-green-700 text-center'><strong>Please insert product images. Only *jpg, jpeg,png and svg* files allowed</strong></div>



  
<div className="w-[100%] flex justify-between my-3  max-lg:flex-col max-lg:gap-4">
            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_1</strong>
              </label>
              <input   name="images_1" type="file" accept="image/*" />
            </div>

            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_2</strong>
              </label>
              <input  name="images_2" type="file" accept="image/*" />
            </div>
</div>

<div className="w-[100%] flex justify-between my-3  max-lg:flex-col max-lg:gap-4">
            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_3</strong>
              </label>
              <input  name="images_3" type="file" accept="image/*" />
            </div>

            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_4</strong>
              </label>
              <input  name="images_4" type="file" accept="image/*" />
            </div>
        
</div>

<div className='w-[70%] text-sm mt-4  max-lg:w-[100%]'>
<div className='flex flex-col gap-3  my-3'>
<div className=" flex gap-2 rounded-sm border-2  items-center pl-2">
           <label><h3><strong>Product title</strong></h3></label>
          <input name='title' className="border text-black  border-gray-600 w-[100%] inline-block p-2" type="text" value={allTexts.title} />
        </div>
        <div className=" flex gap-2 rounded-sm border-2  items-center pl-2">
            <label><strong>Product description</strong></label>
          <textarea name='description' className="border text-black border-gray-600 w-[100%] inline-block p-4" type="text" value={allTexts.description} />
        </div>
</div>
<div className=" flex justify-between my-3 ">

<div className=" flex flex-col gap-1">
    <label><strong>Price</strong></label>
  <input name='price' className=" text-black  border-2  border-gray-600  rounded-sm  w-[100%] inline-block p-2" type="text" value={allTexts.price} />
</div>

<div className=" flex flex-col gap-1">
    <label><strong>Product Brand</strong></label>
  <input name='brand' className=" text-black  border-2  border-gray-600  rounded-sm  w-[100%] inline-block p-2" type="text" value={allTexts.brand} />
</div>

<div className=" flex flex-col gap-1">
    <label><strong>Location</strong></label>
  <input name='location' className=" text-black  border-2  border-gray-600  rounded-sm  w-[100%] inline-block p-2" type="text" value={allTexts.location} />
</div>
</div>

<div className='w-[100%] flex justify-between my-3'>
<div className=" flex flex-col gap-1">
    <label><strong>Color</strong></label>
  <input name='color' className=" text-black  border-2  border-gray-600  rounded-sm  w-[100%] inline-block p-2" type="text" value={allTexts.color} />
</div>
<div className=" flex flex-col gap-1">
    <label><strong>Number of sold</strong></label>
  <input name='sold' className=" text-black rounded-sm border-2  border-gray-600   w-[100%] inline-block p-2" type="text" value={allTexts.sold} />
</div>
</div>

<div className=" my-3 ">
            <label><strong className='text-xl'>Any other product Details</strong></label>
          <textarea name = 'details' className="rounded-sm border-2  border-gray-600   text-black  w-[100%] inline-block p-4" type="text" value={allTexts.details} />
        </div>
        <div className='container'>
             <div className=" flex justify-between my-3 ">
             <div className=" flex flex-col gap-1">
    <label><strong>Category</strong></label>
  <input name='category' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value={allDropdowns.category} />
</div>

<div className=" flex flex-col gap-1">
    <label><strong>Condition</strong></label>
  <input name='condition' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value={allDropdowns.condition} />
</div>

<div className=" flex flex-col gap-1">
    <label><strong>Person</strong></label>
  <input name='person' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value={allDropdowns.person} />
</div>
</div>

<div className=" flex justify-between my-3">

<div className=" flex flex-col gap-1">
    <label><strong>Stock</strong></label>
  <input name='stock' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value={allDropdowns.stock} />
</div>



<div className=" flex flex-col gap-1">
    <label><strong>Fault</strong></label>
  <input name='fault' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value={allDropdowns.fault} />
</div>
<div className='flex m-2 p-1 items-center  border-2  border-gray-600 rounded-sm'>
<div className=" flex flex-col gap-1">
    <label><strong>University</strong></label>
  <input name='university' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value={allDropdowns.university} />
</div>
</div>

</div>



      <div className='container'>
        <div className='flex justify-center gap-4 my-3'>
<div className=" flex flex-col gap-1 w-[40%]">
    <label><strong>Your Name</strong></label>
<input name='seller' className=" text-black rounded-sm border-2  border-gray-600 w-[100%] inline-block p-2" type="text" value= {sellerInfo.seller} />
</div>

<div className=" flex flex-col gap-1 w-[60%]">
    <label><strong>Your Location</strong></label>
<input name='sellerLocation' className=" text-black rounded-sm border-2  border-gray-600 w-[100%] inline-block p-2" type="text" value= {sellerInfo.sellerLocation} />
</div>

</div>


<div className=" flex justify-between my-3">

<div className=" flex flex-col gap-1">
    <label><strong>Phone Number_1</strong></label>
<input name='mobile' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value= {sellerInfo.mobile} />
</div>

<div className=" flex flex-col gap-1">
    <label><strong>Phone Number_2</strong></label>
<input name='mobile2' className=" text-black rounded-sm border-2  border-gray-600  w-[100%] inline-block p-2" type="text" value= {sellerInfo.mobile2} />
</div>
</div>
      </div>
</div>
          </div>
      
         

    

</div>

<div className='product-nav-buttons flex justify-between'>
    <button onClick={moveBackward} className='backward-button p-3 bg-[#FF0800] rounded-md '><strong>Previous</strong></button>
    <button onClick={moveForward} className='forward-button p-3 bg-[#00D467] rounded-md'><strong>Finish</strong></button>
</div>
    </div>
  )
}