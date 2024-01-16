import React, { useState, useRef } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'; 
import { MdCancel } from "react-icons/md";
import Select from 'react-select';
import { ColorRing  } from 'react-loader-spinner'
import axios from 'axios';
import { universities, categories } from '../../Constants/Universities'
import { Tokenerrormodal } from '../../Modals/Forms';



export const Productdropdowns= ()=> {
  const [selectedOption, setSelectedOption] = useState(null);
  const [universitySelectedOption, setUniversitySelectedOption] = useState(null);
  const [signin, setSignin] = useState(false);
  const [loading, setLoading] = useState(false);
  const CREATE_PRODUCT_API_KEY = 'https://campusbuy.onrender.com/createproduct'
  const navigate = useNavigate();
  const { id } = useParams();
  const storedUserData = JSON.parse(localStorage.getItem('userData'));  


    const dispatch = useDispatch()
    const productFormRef = useRef();

    const sendProductDropdowns = (product)=> dispatch({ type:'SEND_PRODUCT_DROPDOWNS', product : product })
    const toggleProductForm = (productToggle)=> dispatch({ type:'TOGGLE_PRODUCT_FORM', productToggle : productToggle })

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
    
    const moveForward = async (e)=> {
        e.preventDefault();
    
       try{
        openLoading()
        const formData = new FormData(productFormRef.current);            
        const userData = {};
            formData.forEach((value, key) => {
                userData[key] = value;
            });
            const response = await axiosInstance.post(CREATE_PRODUCT_API_KEY , userData);
  
      // Log the parsed user data
      console.log(response.data);

            sendProductDropdowns(response.data);
            toggleProductForm('Checkout');

       }catch (error){
        if(error.response){
          if (error.response.status === 403) {
              openSignin(true);
              setTimeout(() => {
                closeSignin();
                navigate('/signin')
              }, 3000);
            }else {
        console.error('Error creating your product:', error);
      // Handle error as needed
            }
       }
      }finally {
        closeLoading(); // Set loading to false after the request (whether success or failure)
      }
          };

    const dropdown = useSelector(state => state.productDropdown.productDropdown)
    console.log(dropdown)


    const handleChange = (selectedOption) => {
      setSelectedOption(selectedOption);
    };
    const handleUniversityChange = (universitySelectedOption) => {
      setUniversitySelectedOption(universitySelectedOption);
    };
    
    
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

<div className='w-[100%] '>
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
</div>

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
        options={categories.map((category) => ({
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
        options={universities.map((university) => ({
          value: university.title,
          label: university.title,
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

          <div className='product-nav-buttons flex justify-center'>
    <button onClick={moveForward} className='forward-button p-3 bg-[#00D467] rounded-md'><strong>Next</strong></button>
</div>
          </form>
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
          <div className='  border p-4'>{signin && <Tokenerrormodal/>}</div>
        </div>
    )
}


export const Checkout=()=>{

  const dispatch = useDispatch();
  const UPLOAD_IMAGES_API_KEY = 'https://campusbuy.onrender.com/uploadproductimage';
  const allDropdowns = useSelector((state) => state.productDropdown.productDropdown);
  const toggleProductForm = (productToggle)=> dispatch({ type:'TOGGLE_PRODUCT_FORM', productToggle : productToggle })
  const newProductForm = (productForm)=> dispatch({ type:'NEW_PRODUCT_FORM', productForm : productForm })


  const [signin, setSignin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);

  const storedUserData = JSON.parse(localStorage.getItem('userData'));
  const productId = allDropdowns._id;

  const { id } = useParams();
  const navigate = useNavigate();

  const openSignin = () => {
    setSignin(true);
  };

  const closeSignin = () => {
    setSignin(false);
  };

  const openLoading = () => {
    setLoading(true);
  };

  const closeLoading = () => {
    setLoading(false);
  };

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

  setAuthToken(storedUserData.accessToken);

  const handleChange = (e) => {
    setImages([...e.target.files]);
  };

//   const moveForward = async (e) => {
//     e.preventDefault();
//    const formData = new FormData();
// // images.length > 0 && images.forEach((image, index) => {
// //   formData.append('images', image);
// //   console.log(image)
// // });
// formData.append('images', images[0])


// for (const [key, value] of formData.entries()) {
//   console.log(key, value);
// }
//     try {
//       openLoading();
//       const response = await axiosInstance.put(`${UPLOAD_IMAGES_API_KEY}/${productId}`, formData);

//       console.log(response.data);
//       newProductForm(response.data);
//       if (response.data) {
//         // toggleProductForm('exit');
//       }
//     } catch (error) {
//       if (error.response) {
//         if (error.response.status === 403) {
//           openSignin(true);
//           setTimeout(() => {
//             closeSignin();
//             navigate('/signin');
//           }, 3000);
//         } else {
//           console.error('Error creating your product:', error);
//         }
//       }
//     } finally {
//       closeLoading();
//     }
//   };
const moveForward = async (e) => {
  e.preventDefault();

  try {
    openLoading();

    const formData = new FormData();
    images.forEach((image, index) => {
      console.log(image)
      formData.append(`image${index + 1}`, image);
    });

    // Log the FormData object
    console.log("FormData:");
    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    const response = await axiosInstance.put(`${UPLOAD_IMAGES_API_KEY}/${productId}`, formData);

    console.log("Response:", response.data);
    newProductForm(response.data);

    if (response.data) {
      // toggleProductForm('exit');
    }
  } catch (error) {
    if (error.response) {
      if (error.response.status === 403) {
        openSignin(true);
        setTimeout(() => {
          closeSignin();
          navigate('/signin');
        }, 3000);
      } else {
        console.error('Error creating your product:', error);
      }
    } else {
      console.error('Unexpected error:', error);
    }
  } finally {
    closeLoading();
  }
};


  console.log(images)

  return(
    <div className='container my-6'>
          <div className='container  flex flex-col  items-center'>
<div className='text-xl text-green-700 text-center'><strong>Please insert product images. Only *jpg, jpeg,png and svg* files allowed</strong></div>

<form onSubmit={moveForward}>
  <div className="w-[100%] flex justify-between my-3  max-lg:flex-col max-lg:gap-4">
            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_1</strong>
              </label>
              <input onChange={handleChange}  name="images" type="file"  />
            </div>

            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_2</strong>
              </label>
              <input onChange={handleChange}  name="images" type="file"  />
            </div>
</div>

<div className="w-[100%] flex justify-between my-3  max-lg:flex-col max-lg:gap-4">
            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_3</strong>
              </label>
              <input onChange={handleChange}  name="images" type="file"  />
            </div>
           <div className="flex flex-col gap-1">
              <label>
                <strong>Image_4</strong>
              </label>
              <input onChange={handleChange}  name="images" type="file"  />
            </div>
        
</div>
<div className='product-nav-buttons flex justify-center'>
    <button onClick={moveForward} className='forward-button p-3 bg-[#00D467] rounded-md'><strong>Finish</strong></button>
</div>
</form>
</div>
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
    <p style={{ color: 'white', marginTop: '10px' }}>Please wait. creating Product...</p>
  </div>}
</div>
  <div className='  border p-4'>{signin && <Tokenerrormodal/>}</div>
    </div>
  )
}


export const Viewproduct = ()=> {
  const navigate = useNavigate(); 
  const dispatch = useDispatch();
  const toggleProductForm = (productToggle)=> dispatch({ type:'TOGGLE_PRODUCT_FORM', productToggle : productToggle })

  const closeModals =()=>{
    toggleProductForm(false)
  }

  const newProduct = ()=> {
    navigate('/newproduct/:title')
  }

  return(
    <div className='container'>
      <div className='w-[100%] max-lg:hidden'>
        <div className="p-3 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
          <a onClick={newProduct} className='text-xl  text-orange-700'><strong>View Product</strong></a>
          <h1 className='text-4xl text-bold text-green-700'>Your product has been uploaded!</h1>
          <MdCancel onClick={closeModals} className=" w-[30px] h-[30px] sell-product-cancel-button" />
        </div>
       </div>
        

        <div className='hidden max-lg:block'>
        <div className="p-1 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
        <a onClick={newProduct} className='text-xl  text-orange-700'><strong>View Product</strong></a>
          <h1 className='text-4xl text-bold text-green-700'>Your product has been uploaded!</h1>
          <MdCancel onClick={closeModals} className=" w-[20px] h-[20px] sell-product-cancel-button" />
        </div>
        </div>
    </div>
  )
}
