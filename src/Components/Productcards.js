import React, {useState} from 'react';
import { useDispatch } from 'react-redux'; 
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import images from '../Constants/images.js';
import { TbCurrencyNaira } from 'react-icons/tb';
import { MdCancel } from "react-icons/md";
import { IoMdCloudDone } from "react-icons/io";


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

const Productcard = trendingProducts
  ? trendingProducts.map((Product) => {
      const truncatedDescription = truncateDescription(Product.description, 25);

      const moveForward = async () => {
        await localStorage.setItem('product', JSON.stringify(Product._id));
        const product = await JSON.parse(localStorage.getItem('product'));
        console.log(product);
        const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${product}`;

        const response = await axios.get(GET_PRODUCT_API_KEY);
        if (response.data) {
          await localStorage.setItem('fullproduct', JSON.stringify(response.data));
          console.log(response.data);
        }
        await navigate(`/trendingproductpage/${Product?._id}/${Product?.title}`);
      };

      const addWishlist = async () => {
        const accessedToken = JSON.parse(localStorage.getItem('userData'));

        if (!accessedToken) {
          setTimeout(() => {
            navigate('/signin');
          }, 3000);
        } else {
          try {
            const formData = new FormData();
            formData.append('productId', Product._id);
            console.log(Product._id);

            const response = await axiosInstance.put(WISHLIST_API_KEY, formData);

            alert('Added to wishlist!');
            console.log(response.data);
          } catch (error) {
            console.error('Error adding to wishlist:', error);
          }
        }
      };

      return (
        <div className='product-card flex w-[30%] max-lg:w-[95%] max-lg:flex-col justify-center items-center my-3 py-3 px-1 ' key={Product._id}>
          <div  className='card mb-3'>
            <div onClick={moveForward}>
              <div className='card-person'>{Product.person}</div>
            <img src={Product.images[0]} className='card-img-top' alt='...' />
            <div className='card-body'>
              <h5 className='card-title'>
                <strong>{Product.title}</strong>
              </h5>
              <p className='card-text'>{truncatedDescription}</p>
              <div className='product-price d-flex gap-2 align-items-center'>
                <TbCurrencyNaira className='naira' />
                <h3 className='card-price-text text-2xl'>{Product.price}</h3>
              </div>
              <p className='card-location'>
                <strong>Location:</strong> {Product.location}
              </p>
              <p className='card-brand'>
                <strong>Brand:</strong> {Product.brand}
              </p>
              <p className='card-brand'>
                <strong>Condition:</strong> {Product.condition}
              </p>
              </div>
              </div>
              <div className='flex justify-between'>
                <button onClick={moveForward} className='btn btn-primary'>
                  View Product
                </button>
                <NavLink onClick={addWishlist} className='btn btn-secondary'>
                  Add to Wishlist
                </NavLink>
              
            </div>
          </div>
        </div>
      );
    })
  : null;

return Productcard;

  }

  export const Mobiletrendingproductscards = () => {
    const navigate = useNavigate();
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
  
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
    if (accessedToken && accessedToken.accessToken) {
      setAuthToken(accessedToken.accessToken);
    }
  
    // Now, you can use axiosInstance for your requests with the token included in the headers
  
    const trendingProducts = JSON.parse(localStorage.getItem('trendingproducts'));
  
    const Productcard = trendingProducts
      ? trendingProducts.map((Product) => {
          const truncatedDescription = truncateDescription(Product.description, 25);
  
          const moveForward = async () => {
            await localStorage.setItem('product', JSON.stringify(Product._id));
            const product = await JSON.parse(localStorage.getItem('product'));
            console.log(product);
            const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${product}`;
  
            const response = await axios.get(GET_PRODUCT_API_KEY);
            if (response.data) {
              await localStorage.setItem('fullproduct', JSON.stringify(response.data));
              console.log(response.data);
            }
            await navigate(`/trendingproductpage/${Product?._id}/${Product?.title}`);
          };
  
          const addWishlist = async () => {
            const accessedToken = JSON.parse(localStorage.getItem('userData'));
  
            if (!accessedToken) {
              setTimeout(() => {
                navigate('/signin');
              }, 3000);
            } else {
              try {
                const formData = new FormData();
                formData.append('productId', Product._id);
                console.log(Product._id);
  
                const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
  
                alert('Added to wishlist!');
                console.log(response.data);
              } catch (error) {
                console.error('Error adding to wishlist:', error);
              }
            }
          };
  
          return (
            <div className='product-card  m-1 p-1' key={Product._id}>
              <div  className='card mb-3'>
                <div className='card-person'>{Product.person}</div>
                <div onClick={moveForward} className='flex gap-2'>
                  <div>
                    <img src={Product.images[0]} className='card-img-top' alt='...' />
                  </div>
                  <div>
                    <h5 className='card-title'>
                      <strong>{Product.title}</strong>
                    </h5>
                    <p className='card-text'>{truncatedDescription}</p>
                    <div className='product-price d-flex gap-2 align-items-center'>
                      <TbCurrencyNaira className='naira' />
                      <h3 className='card-price-text text-2xl'>{Product.price}</h3>
                    </div>
                    <p className='card-location'>
                      <strong>Location:</strong> {Product.location}
                    </p>
                    <p className='card-brand'>
                      <strong>Brand:</strong> {Product.brand}
                    </p>
                    <p className='card-brand'>
                      <strong>Condition:</strong> {Product.condition}
                    </p>
                  </div>
                </div>
                <div className='card-body'>
                  <div className='flex justify-between'>
                    <button onClick={moveForward} className='btn btn-primary'>
                      View Product
                    </button>
                    <NavLink onClick={addWishlist} className='btn btn-secondary'>
                      Add to Wishlist
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      : null;
  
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
  
  const trendingProducts = JSON.parse(localStorage.getItem('searchedproducts'));



  if (trendingProducts && trendingProducts.length > 0) {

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

     const addWishlist = async () => {
    const accessedToken = JSON.parse(localStorage.getItem('userData'));

    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('productId', Product._id);
        console.log(Product._id)

        const response = await axiosInstance.put(WISHLIST_API_KEY, formData);

        alert("Added to wishlist!");
        console.log(response.data);
      } catch (error) {
        console.error('Error adding to wishlist:', error);
      }
    }
  };

      return (
        <div className='product-card flex w-[40%] max-lg:w-[95%] max-lg:flex-col justify-center  m-3 p-3 max-lg:m-0 max-lg:p-0' key={Product._id}>
           <div className="card mb-3">
            <div onClick={moveForward} ><div className='card-person'>{Product.person}</div>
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
              </div>
              </div>
            
  <div className='flex justify-between'>
                <button onClick={moveForward} className="btn btn-primary">View Product</button>
              <NavLink onClick={addWishlist} className="btn btn-secondary">Add to Wishlist</NavLink>
  </div>         
          </div>
        </div>
      );
    });

    return Productcard;
  } else {
    return (
      <div className="text-center">No Products found</div>
    );
  }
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


   const addWishlist = async () => {
  const accessedToken = JSON.parse(localStorage.getItem('userData'));

  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
    try {
      const formData = new FormData();
      formData.append('productId', Product._id);
      console.log(Product._id)

      const response = await axiosInstance.put(WISHLIST_API_KEY, formData);

      alert("Added to wishlist!");
      console.log(response.data);
    } catch (error) {
      console.error('Error adding to wishlist:', error);
    }
  }
};


    
    return (
      <div className='product-card m-1 p-1' key={Product._id}>
        <div className="card mb-3">
          <div className='card-person'>{Product.person}</div>
          <div onClick={moveForward}  className='flex gap-2'>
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


export const Wishlistcards = () => {
  const wishlistCard = JSON.parse(localStorage.getItem('wishlistcard'));
  const navigate= useNavigate();
  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
  const GET_WISHLIST_API_KEY= "https://campusbuy.onrender.com/getwishlist";  
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const dispatch = useDispatch();
  const sendWishlist = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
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

   if(wishlistCard && wishlistCard.length > 0){
    return wishlistCard.map((Product, index) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    const moveForward = async()=>{   
      await  localStorage.setItem('fullproduct', JSON.stringify(Product));
       console.log(Product)
    await navigate(`/trendingproductpage/${Product?._id}/${Product?.title}`);
   }

   const deleteWishlist = async () => {
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
  
    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('productId', Product._id);
        console.log(Product._id)
        

        const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
        const getWishlist = await axiosInstance.get(GET_WISHLIST_API_KEY)
        await localStorage.setItem("wishlistcard", JSON.stringify(getWishlist.data));
        sendWishlist("Wishlist")
        await navigate((`/mainpage/${accessedToken.id}`))
  
        alert("Removed from wishlist!");
        console.log(response.data);
      } catch (error) {
        console.error('Error removing to wishlist:', error);
      }
    }
  };
  
    return (
      <div className='product-card  w-[100%] max-lg:w-[95%] flex  gap-2 justify-center items-center  m-3 p-3 max-lg:m-0 max-lg:p-0' key={Product._id}>
        {/* <div><input type="checkbox"
            checked={isCheckedList[index]}
            onChange={() => onCheckboxToggle(index)}/> </div> */}
        <div className=" mb-3 flex gap-3 relative">
        <div className='card-person'>{Product.person}</div>

          <div className='w-[30%]'>
          <img src={Product.images[0]} className="card-img-top" alt="image" /></div>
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
            <div className='flex justify-between'> 
           <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <button onClick={deleteWishlist} className="btn btn-danger">Delete Product</button> 
          </div>
          </div>
        </div>
      </div>
    );
  });

  
}else{
  return(
    <div>No products in wishlist</div>
  )
}
}

export const Wishlistmobilecards = () => {
  const wishlistCard = JSON.parse(localStorage.getItem('wishlistcard'));
  const navigate= useNavigate();
  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
  const GET_WISHLIST_API_KEY= "https://campusbuy.onrender.com/getwishlist";  
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const dispatch = useDispatch();
  const sendWishlist = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });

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

  
  if(wishlistCard && wishlistCard.length > 0){
    return wishlistCard.map((Product, index) => {
    const truncatedDescription = truncateDescription(Product.description,25);

    const moveForward = async()=>{
     
      await  localStorage.setItem('fullproduct', JSON.stringify(Product));
       console.log(Product)
    await navigate(`/trendingproductpage/${Product?._id}/${Product?.title}`);
   }

   const deleteWishlist = async () => {
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
  
    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('productId', Product._id);
        console.log(Product._id)
        

        const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
        const getWishlist = await axiosInstance.get(GET_WISHLIST_API_KEY)
        await localStorage.setItem("wishlistcard", JSON.stringify(getWishlist.data));
        sendWishlist("Wishlist")
        await navigate((`/mainpage/${accessedToken.id}`))
  
        alert("Removed from wishlist!");
        console.log(response.data);
      } catch (error) {
        console.error('Error removing to wishlist:', error);
      }
    }
  };
  

    return (
      <div className='product-card  w-[100%]  flex  gap-2 justify-center items-center text-[10px]' key={Product._id}>
       
        <div className=" mb-3 flex gap-3 relative items-center">
        <div className='card-person'>{Product.person}</div>

          <div className='w-[20%]'>
          <img src={Product.images[0]} className="card-img-top" alt="image" /></div>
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
           <div className='flex justify-between'> 
           <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <button onClick={deleteWishlist} className="btn btn-danger">Delete Product</button></div> 
          </div>
        </div>
      </div>
    );
  });
  }else{
    return(
      <div>No products in wishlist</div>
    )
  }
 
};


export const Yourproductscards = () => {

 
  const yourProductCard = JSON.parse(localStorage.getItem('yourproductscard'));

    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const navigate= useNavigate();

  const dispatch = useDispatch();
  const sendYourproducts = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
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

  if(yourProductCard && yourProductCard.length > 0){
    return yourProductCard.map((Product, index) => {
    const truncatedDescription = truncateDescription(Product.description,25);
    const DELETE_PRODUCT_API_KEY= `https://campusbuy.onrender.com/deleteproduct/${Product._id}`;  
    const GET_YOURPRODUCTS_API_KEY= "https://campusbuy.onrender.com/getyourproduct";

    const moveForward = async()=>{
     
    await  localStorage.setItem('editproduct', JSON.stringify(Product));
     console.log(Product)
  await navigate(`/editproductpage/${Product?._id}/${Product?.title}`);
 }

 const deleteProduct = async () => {
  const accessedToken = JSON.parse(localStorage.getItem('userData'));
console.log(Product._id)
  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
    try {
      
      
      const response = await axiosInstance.delete(DELETE_PRODUCT_API_KEY);
      const getYourProducts = await axiosInstance.get(GET_YOURPRODUCTS_API_KEY)
      await localStorage.setItem("yourproductscard", JSON.stringify(getYourProducts.data));
      sendYourproducts('Yourproducts')
      await navigate((`/mainpage/${accessedToken.id}`))

      alert("Deleted that Product!");
      console.log(response.data);
    } catch (error) {
      console.error('Error deleting your product:', error);
    }
  }
};


    return (
      <div className='product-card  w-[100%] max-lg:w-[95%] flex  gap-2 justify-center items-center  m-3 p-3 max-lg:m-0 max-lg:p-0' key={Product._id}>
        {/* <div><input type="checkbox"
            checked={isCheckedList[index]}
            onChange={() => onCheckboxToggle(index)}/> </div> */}
        <div className=" mb-3 flex gap-3 relative">
        <div className='card-person'>{Product.person}</div>
          <div className='w-[30%]'>
          <img src={Product.images[0]} className="card-img-top" alt="image" /></div>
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
            <div className='flex justify-between'> 
           <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <button onClick={deleteProduct} className="btn btn-danger">Delete Product</button> 
          </div>
          </div>
        </div>
        
      </div>
    );
  });

}else{
  return(
    <div>No products available</div>
  )
}
};



export const Yourproductsmobilecards = () => {


  const yourProductCard = JSON.parse(localStorage.getItem('yourproductscard'));

    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const navigate= useNavigate();

  const dispatch = useDispatch();
  const sendYourproducts = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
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

  if(yourProductCard && yourProductCard.length > 0){
    return yourProductCard.map((Product) => {
    const truncatedDescription = truncateDescription(Product.description,25);
    const DELETE_PRODUCT_API_KEY= `https://campusbuy.onrender.com/deleteproduct/${Product._id}`;  
    const GET_YOURPRODUCTS_API_KEY= "https://campusbuy.onrender.com/getyourproduct";

    const moveForward = async()=>{
     
    await  localStorage.setItem('editproduct', JSON.stringify(Product));
     console.log(Product)
  await navigate(`/editproductpage/${Product?._id}/${Product?.title}`);
 }

 const deleteProduct = async () => {
  const accessedToken = JSON.parse(localStorage.getItem('userData'));
console.log(Product._id)
  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
    try {
      
      
      const response = await axiosInstance.delete(DELETE_PRODUCT_API_KEY);
      const getYourProducts = await axiosInstance.get(GET_YOURPRODUCTS_API_KEY)
      await localStorage.setItem("yourproductscard", JSON.stringify(getYourProducts.data));
      sendYourproducts('Yourproducts')
      await navigate((`/mainpage/${accessedToken.id}`))

      alert("Deleted that Product!");
      console.log(response.data);
    } catch (error) {
      console.error('Error deleting your product:', error);
    }
  }
};



    return (
      <div className='product-card  w-[100%]  flex  gap-2 justify-center items-center text-[10px]' key={Product._id}>
        {/* <div><input type="checkbox"
            checked={isCheckedList[index]}
            onChange={() => onCheckboxToggle(index)}/> </div> */}
        <div className=" mb-3 flex gap-3 relative items-center">
        <div className='card-person'>{Product.person}</div>

          <div className='w-[20%]'>
          <img src={Product.images[0]} className="card-img-top" alt="image" /></div>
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
            <div className='flex justify-between'> 
           <button onClick={moveForward} className="btn btn-primary">View Product</button>
            <button onClick={deleteProduct} className="btn btn-danger">Delete Product</button> 
          </div>
          </div>
        </div>
        
      </div>
    );
  });

}else{
  return(
    <div>No products available</div>
  )
}
}


export const Conversations = () => {  
 
  const conversation = JSON.parse(localStorage.getItem('conversationscard'));
console.log(conversation)
   const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const navigate= useNavigate();

  const dispatch = useDispatch();
  const sendConversations= (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendConversationId = (conversationId) => dispatch({ type: 'GET_CONVERSATION_ID', conversationId });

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

    if(conversation && conversation.length > 0){
    
    return conversation.map((conversations) => {
        const truncatedDescription = truncateDescription(conversations.conversation[0].message,25);
        const DELETE_CONVERSATION_API_KEY= `https://campusbuy.onrender.com/deleteconversation/${conversations._id}`;  
           const GET_CONVERSATIONS_API_KEY= "https://campusbuy.onrender.com/getconversations";
    

        const moveForward = async()=>{
         
        await  localStorage.setItem('newmessage', JSON.stringify(conversations));
      await navigate(`/newconversationpage/${conversations?._id}`);
      sendConversationId(conversations._id)

     }
    
     const deleteConversation = async () => {
      const accessedToken = JSON.parse(localStorage.getItem('userData'));
    console.log(conversations._id)
      if (!accessedToken) {
        setTimeout(() => {
          navigate('/signin');
        }, 3000);
      } else {
        try {
          
          
          const response = await axiosInstance.delete(DELETE_CONVERSATION_API_KEY);
          const getConversations = await axiosInstance.get(GET_CONVERSATIONS_API_KEY)
          await localStorage.setItem("conversationscard", JSON.stringify(getConversations.data));
          sendConversations('Messages')
          await navigate((`/mainpage/${accessedToken.id}`))
    
          alert("Deleted that Conversation!");
          console.log(response.data);
        } catch (error) {
          console.error('Error deleting your conversation:', error);
        }
      }
    };    
        return (
           <div  onClick={moveForward} className='product-card  w-[100%] max-lg:w-[95%] flex  gap-2 justify-center items-center  m-3 p-3 max-lg:m-0 max-lg:p-0' key={conversations._id}>
          
             <div className=" mb-3 flex gap-3 relative">
               <div className="card-body">
                 <h5 className="card-title"><strong>{conversations.conversation[0].receiver}</strong></h5>
                 <p className="card-text">{truncatedDescription}</p>
                
                 <div className='flex justify-between'> 
                <button onClick={moveForward} className="btn btn-primary">View Conversation</button>
                 <button onClick={deleteConversation} className="btn btn-danger">Delete Conversation</button> 
               </div>
               </div>
             </div>
            
           </div>
        );
   
  });

}else{
  return(
    <div>No messages available</div>
  )
}
};