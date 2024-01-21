import React, {useState} from 'react';
import { useSelector } from 'react-redux'; 
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import images from '../Constants/images.js';
import { TbCurrencyNaira } from 'react-icons/tb';
import { MdCancel } from "react-icons/md";
import { IoMdCloudDone } from "react-icons/io";
import {Postproduct} from './Postproduct';


const truncateDescription = (description, wordLimit) => {
  const words = description.split(' ');
  if (words.length > wordLimit) {
    return words.slice(0, wordLimit).join(' ') + '...';
  }
  return description;
};



export const Trendingproductscards = () => {

  const navigate= useNavigate();
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  
  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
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
  if (accessedToken && accessedToken.accessToken){
    setAuthToken(accessedToken.accessToken);
  }
  // Now, you can use axiosInstance for your requests with the token included in the headers
  const trendingProducts = useSelector(state => state.trendingProducts.trendingProducts);
  console.log(trendingProducts);


  
  const addWishlist = async()=>{
    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
    const Products = accessedToken?._id;
  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
  const response = await axiosInstance.put(WISHLIST_API_KEY , Products._id);
  console.log(response.data);
  }
  
  }


  const Productcard = trendingProducts.map((Product) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    const moveForward = async()=>{
      await localStorage.setItem('product', JSON.stringify(Product._id));
      const product = await JSON.parse(localStorage.getItem('product'));
      console.log(product);
      const GET_PRODUCT_API_KEY= `https://campusbuy.onrender.com/getproduct/${product}`;

        const response = await axios.get(GET_PRODUCT_API_KEY);
      if (response.data){
       await  localStorage.setItem('fullproduct', JSON.stringify(response.data));
        console.log(response.data)      
      }
     await navigate(`/trendingproductpage/${Product?._id}/${Product?.title}`);
    }

    return (
      <div className='product-card flex w-[30%] max-lg:w-[95%] max-lg:flex-col justify-center items-center m-3 p-3 max-lg:m-0 max-lg:p-0' key={Product._id}>
        <div className="card mb-3">
          <div className='card-person'>{Product.person}</div>
          <img src={Product.images[0]} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
<div className='flex justify-between'>
              <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <NavLink onClick={addWishlist} className="btn btn-secondary">Add to Wishlist</NavLink>
</div>          </div>
        </div>
      </div>
    );
  });

  return Productcard;
};


export const Mobiletrendingproductscards = () => {

  const navigate= useNavigate();
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  
  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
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
  if (accessedToken && accessedToken.accessToken){
    setAuthToken(accessedToken.accessToken);
  }
  
  
  // Now, you can use axiosInstance for your requests with the token included in the headers
  
  
  const addWishlist = async()=>{
    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
    const Products = accessedToken?._id;
  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
  const response = await axiosInstance.put(WISHLIST_API_KEY , Products._id);
  console.log(response.data);
  }
  
  }
  const trendingProducts = useSelector(state => state.trendingProducts.trendingProducts)


  const Productcard = trendingProducts.map((Product) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    const moveForward = async()=>{
      await localStorage.setItem('product', JSON.stringify(Product._id));
      const product = await JSON.parse(localStorage.getItem('product'));
      console.log(product);
      const GET_PRODUCT_API_KEY= `https://campusbuy.onrender.com/getproduct/${product}`;

        const response = await axios.get(GET_PRODUCT_API_KEY);
      if (response.data){
       await  localStorage.setItem('fullproduct', JSON.stringify(response.data));
        console.log(response.data)      
      }
     await navigate(`/trendingproductpage/${Product?._id}/${Product?.title}`);
    }

    return (
      <div className='product-card  m-1 p-1' key={Product._id}>
        <div className="card mb-3">
          <div className='card-person'>{Product.person}</div>
         <div className='flex gap-2'>
         <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
          <div><h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p></div>
         </div>
          <div className="card-body">
            
<div className='flex justify-between'>
              <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <NavLink onClick={addWishlist} className="btn btn-secondary">Add to Wishlist</NavLink>
</div>          </div>
        </div>
      </div>
    );
  });

  return Productcard;
};


export const Productcard = () => {

  const navigate= useNavigate();
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  
  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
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
  if (accessedToken && accessedToken.accessToken){
    setAuthToken(accessedToken.accessToken);
  }  
  // Now, you can use axiosInstance for your requests with the token included in the headers
  
  
  const addWishlist = async()=>{
    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
    const Products = accessedToken?._id;
  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
  const response = await axiosInstance.put(WISHLIST_API_KEY , Products._id);
  console.log(response.data);
  }
  
  }
  
  const trendingProducts = useSelector(state => state.trendingProducts.trendingProducts)



  const Productcard = trendingProducts.map((Product) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    const moveForward = async()=>{
      await localStorage.setItem('product', JSON.stringify(Product._id));
      const product = await JSON.parse(localStorage.getItem('product'));
      console.log(product);
      const GET_PRODUCT_API_KEY= `https://campusbuy.onrender.com/getproduct/${product}`;

        const response = await axios.get(GET_PRODUCT_API_KEY);
      if (response.data){
       await  localStorage.setItem('mainproduct', JSON.stringify(response.data));
        console.log(response.data)      
      }
     await navigate(`/productpage/${Product?._id}/${Product?.title}`);
    }


    return (
      <div className='product-card flex w-[40%] max-lg:w-[95%] max-lg:flex-col justify-center  m-3 p-3 max-lg:m-0 max-lg:p-0' key={Product._id}>
         <div className="card mb-3">
          <div className='card-person'>{Product.person}</div>
          <img src={Product.images[0]} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
<div className='flex justify-between'>
              <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <NavLink onClick={addWishlist} className="btn btn-secondary">Add to Wishlist</NavLink>
</div>          </div>
        </div>
      </div>
    );
  });

  return Productcard;
};

export const Mobileproductcard = () => {

  const navigate= useNavigate();
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  
  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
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
  if (accessedToken && accessedToken.accessToken){
    setAuthToken(accessedToken.accessToken);
  }
  
  
  // Now, you can use axiosInstance for your requests with the token included in the headers
  
  
  const addWishlist = async()=>{
    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
    const Products = accessedToken?._id;
  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
  const response = await axiosInstance.put(WISHLIST_API_KEY , Products._id);
  console.log(response.data);
  }
  
  }
  const trendingProducts = useSelector(state => state.trendingProducts.trendingProducts)


  const Productcard = trendingProducts.map((Product) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    const moveForward = async()=>{
      await localStorage.setItem('product', JSON.stringify(Product._id));
      const product = await JSON.parse(localStorage.getItem('product'));
      console.log(product);
      const GET_PRODUCT_API_KEY= `https://campusbuy.onrender.com/getproduct/${product}`;

        const response = await axios.get(GET_PRODUCT_API_KEY);
      if (response.data){
       await  localStorage.setItem('mainproduct', JSON.stringify(response.data));
        console.log(response.data)      
      }
     await navigate(`/productpage/${Product?._id}/${Product?.title}`);
    }


    return (
      <div className='product-card  m-1 p-1' key={Product._id}>
        <div className="card mb-3">
          <div className='card-person'>{Product.person}</div>
         <div className='flex gap-2'>
         <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
          <div><h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p></div>
         </div>
          <div className="card-body">
            
<div className='flex justify-between'>
              <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <NavLink onClick={addWishlist} className="btn btn-secondary">Add to Wishlist</NavLink>
</div>          </div>
        </div>
      </div>
    );
  });

  return Productcard;
};



export const Wishlistcards = ({ isCheckedList, onCheckboxToggle }) => {
  const Productcard = images.Card.map((Product, index) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    return (
      <div className='product-card  w-[100%] max-lg:w-[95%] flex  gap-2 justify-center items-center  m-3 p-3 max-lg:m-0 max-lg:p-0' key={Product._id}>
        <div><input type="checkbox"
            checked={isCheckedList[index]}
            onChange={() => onCheckboxToggle(index)}/> </div>
        <div className=" mb-3 flex gap-3 relative">
        <div className='card-person'>{Product.person}</div>

          <div className='w-[30%]'>
          <img src={Product.photos[0].image_1} className="card-img-top" alt="..." /></div>
          <div className="card-body">
            <h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center justify-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
            <NavLink to={`/productpage/${Product?.title}`} className="btn btn-primary">View Product</NavLink>
          </div>
        </div>
      </div>
    );
  });

  return Productcard;
};

export const Wishlistmobilecards = ({ isCheckedList, onCheckboxToggle }) => {
  const Productcard = images.Card.map((Product, index) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    return (
      <div className='product-card  w-[100%]  flex  gap-2 justify-center items-center text-[10px]' key={Product._id}>
        <div><input type="checkbox"
            checked={isCheckedList[index]}
            onChange={() => onCheckboxToggle(index)}/> </div>
        <div className=" mb-3 flex gap-3 relative items-center">
        <div className='card-person'>{Product.person}</div>

          <div className='w-[20%]'>
          <img src={Product.photos[0].image_1} className="card-img-top" alt="..." /></div>
          <div className="card-body">
            <h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center justify-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
            <NavLink to={`/productpage/${Product?.title}`} className="btn btn-primary">View Product</NavLink>
          </div>
        </div>
      </div>
    );
  });

  return Productcard;
};


export const Yourproductscards = ({ isCheckedList, onCheckboxToggle }) => {

  const [modals, setModals] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  const openSuccessMessage = () => {
    setSuccessMessage('Product saved! !');
  };

  const closeSuccessMessage = () => {
    setSuccessMessage(false);
  };

  const openModals = () => {
    setModals(true);
  };

  const closeModals = () => {
    setModals(false);
  };


  const Productcard = images.Card.map((Product, index) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    return (
      <div className='product-card  w-[100%] max-lg:w-[95%] flex  gap-2 justify-center items-center  m-3 p-3 max-lg:m-0 max-lg:p-0' key={Product._id}>
        <div><input type="checkbox"
            checked={isCheckedList[index]}
            onChange={() => onCheckboxToggle(index)}/> </div>
        <div className=" mb-3 flex gap-3 relative">
        <div className='card-person'>{Product.person}</div>
        <div className='card-person-button'><button onClick={openModals} className='p-2 rounded-md bg-blue-600'>Edit</button></div>

          <div className='w-[30%]'>
          <img src={Product.photos[0].image_1} className="card-img-top" alt="..." /></div>
          <div className="card-body">
            <h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center justify-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
            <NavLink to={`/productpage/${Product?.title}`} className="btn btn-primary">View Product</NavLink>
          </div>
        </div>
        <div className='sell-product-modal w-[75%]'>
              {modals && <Postproduct closeModals={closeModals} openSuccessMessage={openSuccessMessage}/>}

              {successMessage && (
                        <div className=" max-lg:w-[300px] mt-3 sell-product-response">
                          <div className="bg-black rounded-lg flex flex-col justify-center items-center max-lg:p-2 max-lg:m-2 ">
                            <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] max-lg:p-4">
                              <button className="bg-white ml-auto" onClick={closeSuccessMessage}>
                              <MdCancel className="ml-auto w-[30px] h-[30px] bg-black text-white" />
                              </button>
                              <p className="text-white font-black text-center text-xl mb-2">{successMessage}</p>
                              <div><IoMdCloudDone className='sent-message-done' /></div>
                            </div>
                          </div>
                        </div>
                      )}

            </div>
      </div>
    );
  });

  return Productcard;
};

export const Yourproductsmobilecards = ({ isCheckedList, onCheckboxToggle }) => {

  const [modals, setModals] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  const openSuccessMessage = () => {
    setSuccessMessage('Product saved! !');
  };

  const closeSuccessMessage = () => {
    setSuccessMessage(false);
  };

  const openModals = () => {
    setModals(true);
  };

  const closeModals = () => {
    setModals(false);
  };



  const Productcard = images.Card.map((Product, index) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    return (
      <div className='product-card  w-[100%]  flex  gap-2 justify-center items-center text-[10px]' key={Product._id}>
        <div><input type="checkbox"
            checked={isCheckedList[index]}
            onChange={() => onCheckboxToggle(index)}/> </div>
        <div className=" mb-3 flex gap-3 relative items-center">
        <div className='card-person'>{Product.person}</div>
        <div className='card-person-button'><button onClick={openModals} className='p-2 rounded-md bg-blue-600'>Edit</button></div>


          <div className='w-[20%]'>
          <img src={Product.photos[0].image_1} className="card-img-top" alt="..." /></div>
          <div className="card-body">
            <h5 className="card-title"><strong>{Product.title}</strong></h5>
            <p className="card-text">{truncatedDescription}</p>
            <div className='product-price d-flex gap-2 align-items-center justify-center'>
              <TbCurrencyNaira className='naira' />
              <h3 className="card-price-text text-2xl">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
            <NavLink to={`/productpage/${Product?.title}`} className="btn btn-primary">View Product</NavLink>
          </div>
        </div>
        <div className='sell-product-modal w-[100%]'>
              {modals && <Postproduct closeModals={closeModals} openSuccessMessage={openSuccessMessage}/>}

              {successMessage && (
                        <div className="container max-lg:w-[300px] mt-3 sell-product-response">
                          <div className="bg-black rounded-lg flex flex-col justify-center items-center max-lg:p-2 max-lg:m-2 ">
                            <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] max-lg:p-4">
                              <button className="bg-white ml-auto" onClick={closeSuccessMessage}>
                              <MdCancel className="ml-auto w-[30px] h-[30px] bg-black text-white" />
                              </button>
                              <p className="text-white font-black text-center text-xl mb-2">{successMessage}</p>
                              <div><IoMdCloudDone className='sent-message-done' /></div>
                            </div>
                          </div>
                        </div>
                      )}

            </div>
      </div>
    );
  });

  return Productcard;
};
