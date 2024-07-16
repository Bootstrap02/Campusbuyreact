import React, { useState, useRef, useEffect } from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'; 
import { MdCancel } from "react-icons/md";
import Select from 'react-select';
import { ColorRing  } from 'react-loader-spinner'
import axios from 'axios';
import { TbCurrencyNaira } from 'react-icons/tb';
import { universities, categories } from '../../Constants/Universities'
import { Tokenerrormodal } from '../../Modals/Forms';
import { Pageloader } from '../../Modals/Loaders';


export const Editproductdropdowns = () => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [universitySelectedOption, setUniversitySelectedOption] = useState(null);
  const [signin, setSignin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [brand, setBrand] = useState('');
  const [location, setLocation] = useState('');
  const [color, setColor] = useState('');
  const [sold, setSold] = useState('');
  const [details, setDetails] = useState('');
  const [seller, setSeller] = useState('');
  const [sellerLocation, setSellerLocation] = useState('');
  const [mobile, setMobile] = useState('');
  const [mobile2, setMobile2] = useState('');

  const yourProductCard = JSON.parse(localStorage.getItem('editproduct'));
  const UPDATE_PRODUCT_API_KEY = `https://campusbuy.onrender.com/updateproduct/${yourProductCard._id}`;
  const navigate = useNavigate();
  const storedUserData = JSON.parse(localStorage.getItem('userData'));

  const dispatch = useDispatch();
  const productFormRef = useRef();

  const sendEditProductDropdowns = (editProduct) => dispatch({ type: 'SEND_EDIT_PRODUCT_DROPDOWNS', editProduct });
  const toggleEditProductForm = (editProductToggle) => dispatch({ type: 'TOGGLE_EDIT_PRODUCT_FORM', editProductToggle });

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

  useEffect(() => {
    setTitle(yourProductCard.title);
    setDescription(yourProductCard.description);
    setPrice(yourProductCard.price);
    setBrand(yourProductCard.brand);
    setLocation(yourProductCard.location);
    setColor(yourProductCard.color);
    setSold(yourProductCard.sold);
    setDetails(yourProductCard.details);
    setSeller(yourProductCard.seller);
    setSellerLocation(yourProductCard.sellerLocation);
    setMobile(yourProductCard.mobile);
    setMobile2(yourProductCard.mobile2);
  }, [yourProductCard]);

  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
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

  if (storedUserData && storedUserData.accessToken) {
    setAuthToken(storedUserData.accessToken);
  }

  const handlePriceChange = (e) => {
    const inputPrice = e.target.value.replace(/\D/g, '');
    setPrice(inputPrice);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case 'title':
        setTitle(value);
        break;
      case 'description':
        setDescription(value);
        break;
      case 'brand':
        setBrand(value);
        break;
      case 'location':
        setLocation(value);
        break;
      case 'color':
        setColor(value);
        break;
      case 'sold':
        setSold(value);
        break;
      case 'details':
        setDetails(value);
        break;
      case 'seller':
        setSeller(value);
        break;
      case 'sellerLocation':
        setSellerLocation(value);
        break;
      case 'mobile':
        setMobile(value);
        break;
      case 'mobile2':
        setMobile2(value);
        break;
      default:
        break;
    }
  };

  const moveForward = async (e) => {
    e.preventDefault();

    try {
      openLoading();
      const formData = new FormData(productFormRef.current);
      const userData = {};
      formData.forEach((value, key) => {
        userData[key] = value;
      });
      const response = await axiosInstance.put(UPDATE_PRODUCT_API_KEY, userData);

      sendEditProductDropdowns(response.data);
      toggleEditProductForm('Editcheckout');
    } catch (error) {
      if (error.response) {
        if (error.response.status === 403) {
          openSignin(true);
          setTimeout(() => {
            closeSignin();
            navigate('/signin');
          }, 3000);
        } else {
          console.error('Error updating your product:', error);
        }
      }
    } finally {
      closeLoading();
    }
  };

  const handleCategoryChange = (selectedOption) => {
    setSelectedOption(selectedOption);
  };
  const handleUniversityChange = (universitySelectedOption) => {
    setUniversitySelectedOption(universitySelectedOption);
  };

  const conditionOptions = [
    { value: 'new', label: 'New' },
    { value: 'refurbished', label: 'Refurbished' },
    { value: 'used', label: 'Used' },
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

  return (
    <div className='container my-6'>
      <form ref={productFormRef} onSubmit={moveForward} className='w-[100%] flex'>
          <div className='flex flex-col gap-3  my-6'>
            <div className="w-[100%] flex gap-2 rounded-sm items-center pl-2">
              <label><h3><strong>Product title</strong></h3></label>
              <input
                name='title'
                className="border-2 text-black border-gray-400 w-[90%] inline-block p-2"
                value={title}
                type="text"
                placeholder="Your Product Name"
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-1">
              <label><strong>Product Brand</strong></label>
              <input
                name='brand'
                className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                value={brand}
                type="text"
                placeholder="Product Brand"
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-1">
                <label><strong>Product location</strong></label>
                <input
                  name='location'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                  value={location}
                  type="text"
                  placeholder="Product Location"
                  onChange={handleChange}
                />
              </div>
              <div className="flex gap-1">
                <label><strong>Product color</strong></label>
                <input
                  name='color'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                  value={color}
                  type="text"
                  placeholder="Product Color"
                  onChange={handleChange}
                />
              </div>
            <div className="w-[100%] flex gap-2 rounded-sm items-center pl-2">
              <label><strong>Product description</strong></label>
              <textarea
                name='description'
                className="border-2 text-black border-gray-400 w-[90%] inline-block p-4"
                value={description}
                type="text"
                placeholder="Describe your product"
                onChange={handleChange}
              />
            </div>
            <div className="flex gap-1">
                <label><strong>Additional details</strong></label>
                <textarea
                  name='details'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-4"
                  value={details}
                  type="text"
                  placeholder="Additional Details"
                  onChange={handleChange}
                />
              </div>
          </div>



          <div className="w-[100%] flex flex-col justify-between my-3 max-lg:flex-col max-lg:gap-4 ">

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
<label className="input-group-text" for="inputGroupSelect01"><strong>Status</strong></label>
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















          <div className="w-[100%] flex justify-between max-lg:flex-col max-lg:gap-4 my-6">
            <div className="flex gap-1">
              <label><strong>Price</strong></label>
              <div className='flex flex-col'>
                <div className='flex items-center p-2 border-2 rounded-sm border-gray-400'>
                  <div className='w-[10%]'><TbCurrencyNaira className="naira w-[100%] h-[100%]" /></div>
                  <input
                    name='price'
                    value={price}
                    onChange={handlePriceChange}
                    className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                    type="text"
                  />
                </div>
                <strong className='text-[10px] max-lg:text-[7px] text-red-700'>No symbol, comma or letters allowed just numbers</strong>
              </div>
            </div>
            
          </div>
          <div className="w-[100%] flex justify-between max-lg:flex-col max-lg:gap-4 my-6">
            <div className="w-[100%] flex justify-between max-lg:flex-col max-lg:gap-4 my-6">
              
              <div className="flex gap-1">
                <label><strong>Product sold</strong></label>
                <input
                  name='sold'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                  value={sold}
                  type="text"
                  placeholder="Product Sold"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="w-[100%] flex justify-between max-lg:flex-col max-lg:gap-4 my-6">
              
              <div className="flex gap-1">
                <label><strong>Seller</strong></label>
                <input
                  name='seller'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                  value={seller}
                  type="text"
                  placeholder="Seller"
                  onChange={handleChange}
                />
              </div>
              <div className="flex gap-1">
                <label><strong>Seller Location</strong></label>
                <input
                  name='sellerLocation'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                  value={sellerLocation}
                  type="text"
                  placeholder="Seller Location"
                  onChange={handleChange}
                />
              </div>
              <div className='flex flex-col m-2 p-1 items-center  border-2 rounded-sm  border-gray-400'>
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
              <div className="flex gap-1">
                <label><strong>Mobile</strong></label>
                <input
                  name='mobile'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                  value={mobile}
                  type="text"
                  placeholder="Mobile"
                  onChange={handleChange}
                />
              </div>
              <div className="flex gap-1">
                <label><strong>Mobile 2</strong></label>
                <input
                  name='mobile2'
                  className="text-black border-2 rounded-sm w-[100%] border-gray-400 inline-block p-2"
                  value={mobile2}
                  type="text"
                  placeholder="Mobile 2"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <div className="flex justify-center items-center gap-4 my-6">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Update Product</button>
          </div>
      </form>
    </div>
  );
};



export const Editcheckout=()=>{

  const dispatch = useDispatch();
  const UPLOAD_IMAGES_API_KEY = 'https://campusbuy.onrender.com/uploadproductimage';
  const allDropdowns = useSelector((state) => state.editProductDropdown.editProductDropdown);
  const toggleEditProductForm = (editProductToggle)=> dispatch({ type:'TOGGLE_EDIT_PRODUCT_FORM', editProductToggle : editProductToggle })
  const newProductForm = (newProduct)=> dispatch({ type:'NEW_PRODUCT_FORM', newProduct : newProduct })


  const [signin, setSignin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);

  const storedUserData = JSON.parse(localStorage.getItem('userData'));
  const productId = allDropdowns._id;
  console.log(allDropdowns)
  console.log(productId)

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
  });
  

  const setAuthToken = (token) => {
    if (token) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axiosInstance.defaults.headers.common['Authorization'];
    }
  };

  setAuthToken(storedUserData.accessToken);

  const moveForward = async (e) => {
    e.preventDefault();
  
    try {
      openLoading();
  
      const formData = new FormData();
  
      // Loop through each image in selectedImages and append to formData
      selectedImages.forEach((image) => {
        formData.append('images', image);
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
       toggleEditProductForm('exit');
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
          console.error('Error updating your product:', error);
        }
      } else {
        console.error('Unexpected error:', error);
      }
    } finally {
      closeLoading();
    }
  };
  

  const handleChange = (e) => {
    const newSelectedImages = Array.from(e.target.files);
    setSelectedImages((prevImages) => [...prevImages, ...newSelectedImages]);
  
    // Log the selected files
    console.log("Selected Files:", selectedImages);
  };
  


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
              <input onChange={handleChange}  name="images" type="file" accept="image/*"  />
            </div>

            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_2</strong>
              </label>
              <input onChange={handleChange}  name="images" type="file" accept="image/*"  />
            </div>
</div>

<div className="w-[100%] flex justify-between my-3  max-lg:flex-col max-lg:gap-4">
            <div className="flex flex-col gap-1">
              <label>
                <strong>Image_3</strong>
              </label>
              <input onChange={handleChange}  name="images" type="file" accept="image/*"  />
            </div>
           <div className="flex flex-col gap-1">
              <label>
                <strong>Image_4</strong>
              </label>
              <input onChange={handleChange}  name="images" type="file" accept="image/*"  />
            </div>
        
</div>
<div className='product-nav-buttons flex justify-center'>
    <button onClick={moveForward} className='forward-button p-3 bg-[#00D467] rounded-md'><strong>Finish</strong></button>
</div>
</form>
</div>
<div  style={{position: "fixed", top: "50%", left:"50%"}}>
 {loading && <div className='loading-modal flex flex-col justify-center items-center max-lg:my-[6rem] max-lg:py-[6rem]'>    
 <p style={{ color: 'white', marginTop: '10px' }}>Please wait. Editing Images...</p>
<div className='w-[40%] max-lg:w-[70%]'><Pageloader 
  /></div>
  </div>}
</div>
  <div className='  border p-4'>{signin && <Tokenerrormodal/>}</div>
    </div>
  )
}


export const Editviewproduct = ()=> {
  const navigate = useNavigate(); 
  const dispatch = useDispatch();
  const toggleEditProductForm = (editProductToggle)=> dispatch({ type:'TOGGLE_EDIT_PRODUCT_FORM', editProductToggle : editProductToggle })
  const Newproduct = useSelector(state => state.newProduct.newProduct);
  console.log(Newproduct)
  console.log(Newproduct.title)

  const editProducts = (editProduct) => dispatch({ type: 'EDIT_PRODUCT_FORM', editProduct });

const closeModal = () => {
      editProducts(''); // Clear the edit product form
    };
  const closeModals =()=>{
    toggleEditProductForm(null)
    closeModal();
  }

  const newProduct = ()=> {
    navigate(`/newproduct/${Newproduct._id}/${Newproduct.title}`)
    console.log(Newproduct)
    console.log(Newproduct.title)
    toggleEditProductForm(null)
    closeModal();
  }

  return(
    <div className='container sell-product-modal'>
      <div className='w-[100%] max-lg:hidden'>
        <div className="p-3 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
          <a onClick={newProduct} className='text-xl  text-orange-700'><strong>View Product</strong></a>
          <h1 className='text-4xl text-bold text-green-700'>Your product has been updated!</h1>
          <MdCancel onClick={closeModals} className=" w-[30px] h-[30px] sell-product-cancel-button" />
        </div>
       </div>
        

        <div className='hidden max-lg:block'>
        <div className="p-1 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
        <a onClick={newProduct} className='text-xl  text-orange-700'><strong>View Product</strong></a>
          <h1 className='text-xl text-bold text-green-700'>Your product has been updated!</h1>
          <MdCancel onClick={closeModals} className=" w-[50px] h-[50px] sell-product-cancel-button" />
        </div>
        </div>
    </div>
  )
}
