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
  const trendingProducts = JSON.parse(localStorage.getItem('trendingproducts'));



  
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
      <div className='product-card flex w-[30%] max-lg:w-[95%] max-lg:flex-col justify-center items-center my-3 py-3 px-1 ' key={Product._id}>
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
  const trendingProducts = JSON.parse(localStorage.getItem('trendingproducts'));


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
  
  const trendingProducts = JSON.parse(localStorage.getItem('searchedproducts'));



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
   const searchedProducts = JSON.parse(localStorage.getItem('searchedproducts'));



//   const Productcard =  searchedProducts.map((Product) => {
//     const truncatedDescription = truncateDescription(Product.description,25);

//     const moveForward = async()=>{
//       await localStorage.setItem('product', JSON.stringify(Product._id));
//       const product = await JSON.parse(localStorage.getItem('product'));
//       console.log(product);
//       const GET_PRODUCT_API_KEY= `https://campusbuy.onrender.com/getproduct/${product}`;

//         const response = await axios.get(GET_PRODUCT_API_KEY);
//       if (response.data){
//        await  localStorage.setItem('mainproduct', JSON.stringify(response.data));
//         console.log(response.data)      
//       }
//      await navigate(`/productpage/${Product?._id}/${Product?.title}`);
//     }


//     return (
//       <div className='product-card  m-1 p-1' key={Product._id}>
//         <div className="card mb-3">
//           <div className='card-person'>{Product.person}</div>
//          <div className='flex gap-2'>
//          <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
//           <div><h5 className="card-title"><strong>{Product.title}</strong></h5>
//             <p className="card-text">{truncatedDescription}</p>
//             <div className='product-price d-flex gap-2 align-items-center'>
//               <TbCurrencyNaira className='naira' />
//               <h3 className="card-price-text text-2xl">{Product.price}</h3>
//             </div>
//             <p className="card-location"><strong>Location:</strong> {Product.location}</p>
//             <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
//             <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p></div>
//          </div>
//           <div className="card-body">
            
// <div className='flex justify-between'>
//               <button onClick={moveForward} className="btn btn-primary">View Product</button>
//             <NavLink onClick={addWishlist} className="btn btn-secondary">Add to Wishlist</NavLink>
// </div>          </div>
//         </div>
//       </div>
//     );
//   });

//   return Productcard;
// };
const Productcard = searchedProducts ? (
  searchedProducts.map((Product) => {
    const truncatedDescription = truncateDescription(Product.description, 25);

    const moveForward = async () => {
      await localStorage.setItem('product', JSON.stringify(Product._id));
      const product = await JSON.parse(localStorage.getItem('product'));
      console.log(product);
      const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${product}`;

      const response = await axios.get(GET_PRODUCT_API_KEY);
      if (response.data) {
        await localStorage.setItem('mainproduct', JSON.stringify(response.data));
        console.log(response.data);
      }
      await navigate(`/productpage/${Product?._id}/${Product?.title}`);
    };

    return (
      <div className='product-card m-1 p-1' key={Product._id}>
        <div className="card mb-3">
          <div className='card-person'>{Product.person}</div>
          <div className='flex gap-2'>
            <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
            <div>
              <h5 className="card-title"><strong>{Product.title}</strong></h5>
              <p className="card-text">{truncatedDescription}</p>
              <div className='product-price d-flex gap-2 align-items-center'>
                <TbCurrencyNaira className='naira' />
                <h3 className="card-price-text text-2xl">{Product.price}</h3>
              </div>
              <p className="card-location"><strong>Location:</strong> {Product.location}</p>
              <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
              <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
            </div>
          </div>
          <div className="card-body">
            <div className='flex justify-between'>
              <button onClick={moveForward} className="btn btn-primary">View Product</button>
              {/* Assuming addWishlist function is defined */}
              <NavLink onClick={addWishlist} className="btn btn-secondary">Add to Wishlist</NavLink>
            </div>
          </div>
        </div>
      </div>
    );
  })
) : (
  <p>No trending products available.</p>
);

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



export const Yourproductsmobilecards = ({ isCheckedList, onCheckboxToggle }) => {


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
}
