import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux'; 
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaHeart } from "react-icons/fa";
import { TbCurrencyNaira } from 'react-icons/tb';
import { MdCancel } from "react-icons/md";
import { IoMdCloudDone } from "react-icons/io";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MdAccountCircle } from "react-icons/md";
import { Buttonloader, Buttoncopy } from '../Modals/Loaders';


const truncateDescription = (description, wordLimit) => {
  const words = description.split(' ');
  if (words.length > wordLimit) {
    return words.slice(0, wordLimit).join(' ') + '...';
  }
  return description;
};

export const Trendingproductscards = () => {
  const navigate = useNavigate();
  const [buttonloading, setButtonloading]= useState(false);
  const accessedToken = JSON.parse(localStorage.getItem('userData'));

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy.onrender.com',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (accessedToken && accessedToken.accessToken) {
    axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${accessedToken.accessToken}`;
  }

  const trendingProducts = JSON.parse(localStorage.getItem('trendingproducts'));

  if (!trendingProducts) {
    return null;
  }

  return (
    <div className="slider-wrapper">
      <Slider {...settings} className='w-[100%]'>
        {trendingProducts.map((Product) => {
          const truncatedDescription = truncateDescription(Product.description, 25);

          const moveForward = async () => {
            await localStorage.setItem('product', JSON.stringify(Product._id));
            const product = await JSON.parse(localStorage.getItem('product'));
            const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${product}`;

            const response = await axios.get(GET_PRODUCT_API_KEY);
            if (response.data) {
              await localStorage.setItem('fullproduct', JSON.stringify(response.data));
            }
            await navigate(`/trendingproductpage/${Product._id}/${Product.title || Product.name}`);
          };

          const addWishlist = async () => {
            const accessedToken = JSON.parse(localStorage.getItem('userData'));
            setButtonloading(true)
            if (!accessedToken) {
              setTimeout(() => {
                navigate('/signin');
              }, 3000);
            } else {
              try {
                const formData = new FormData();
                formData.append('productId', Product._id);

                await axiosInstance.put(WISHLIST_API_KEY, formData);
                setButtonloading(false)
                alert('Added to wishlist!');
              } catch (error) {
                console.error('Error adding to wishlist:', error);
              }
            }
          };

          return (
            <div className='product-card flex m-3 w-[25%] max-lg:w-[95%] max-lg:flex-col border-2 border-[#FFD700]' key={Product._id}>
              <div className='card p-2 justify-center items-center bg-[#222121]'>
                <div onClick={moveForward}>
                  <img src={Product.images[0]} className='card-img-top' alt='...' width={70} />
                  <div className='card-body text-sm text-white bg-[#222121] text-center'>
                    <h5 className='card-title'>
                      <strong>{Product.title || Product.name}</strong>
                    </h5>
                    {Product.title ? (
                      <div className='product-price d-flex gap-1 align-items-center justify-center'>
                        <TbCurrencyNaira className='naira' />
                        <h3 className='card-price-text text-lg'>{Product.price}</h3>
                      </div>
                    ) : null}
                    <div className='flex my-1 justify-between items-center text-sm'>
                      <p className='card-location'>
                        <strong>{Product.location || Product.coverage}</strong>
                      </p>
                      <p>
                        <strong>{Product.person || Product.status}</strong>
                      </p>
                    </div>
                    {Product.title ? (
                      <div className='flex my-1 justify-between items-center text-sm'>
                        <p className='card-brand'>
                          <strong>{Product.brand}</strong>
                        </p>
                        <p className='card-brand text-[#98FB98]'>
                          <strong>{Product.condition}</strong>
                        </p>
                      </div>
                    ) : (
                      <div className='flex my-1 justify-between items-center text-sm'>
                        <div className='text-[8px] flex flex-col gap-1'>
                          {Product.price1} {Product.service1}
                        </div>
                        <div className='text-[8px] flex flex-col gap-1'>
                          {Product.price2} {Product.service2}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <NavLink onClick={addWishlist} className='btn btn-secondary text-[10px] flex gap-1'>
                {buttonloading ? (<div><Buttonloader/></div>) : ('Add to Wishlist')}
                 <FaHeart className='wishlist-react-icons' />
                </NavLink>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};


  export const Mobiletrendingproductscards = () => {
    const navigate = useNavigate();
    const [buttonloading, setButtonloading]= useState(false);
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
            setButtonloading(true)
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
                setButtonloading(false)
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
                <div className='card-person'>{Product.person || Product.status}</div>
                <div onClick={moveForward} className='flex gap-2'>
                  <div>
                    <img src={Product.images[0]} className='card-img-top' alt='...' />
                  </div>
                  <div>
                    <h5 className='card-title'>
                      <strong>{Product.title || Product.name}</strong>
                    </h5>
                    <p className='card-text'>{truncatedDescription}</p>
                    <div className='product-price d-flex gap-2 align-items-center'>
                      <TbCurrencyNaira className='naira' />
                      <h3 className='card-price-text text-2xl'>{Product.price}</h3>
                    </div>
                    <p className='card-location'>
                      <strong>Location:</strong> {Product.location || Product.coverage}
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
                    <button onClick={moveForward} className='btn bg-bg-[#FEBD69]'>
                      View Product
                    </button>
                    <NavLink onClick={addWishlist} className='btn btn-secondary'>
                    {buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}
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
  const [buttonloading, setButtonloading] = useState(false);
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
        setButtonloading(true)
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
        setButtonloading(false)
        alert("Added to wishlist!");
        console.log(response.data);
      } catch (error) {
        console.error('Error adding to wishlist:', error);
      }
    }
  };

      return (
        <div className='product-card  flex m-3 w-[25%] max-lg:w-[95%] max-lg:flex-col border-2 border-[#FFD700] ' key={Product._id}>
          <div  className='card p-2 justify-center items-center bg-[#222121] '>
          <div onClick={moveForward}>
                  <img src={Product.images[0]} className='card-img-top' alt='...' width={70} />
                  <div className='card-body text-sm text-white bg-[#222121] text-center'>
                    <h5 className='card-title'>
                      <strong>{Product.title || Product.name}</strong>
                    </h5>
                    {Product.title ? (
                      <div className='product-price d-flex gap-1 align-items-center justify-center'>
                        <TbCurrencyNaira className='naira' />
                        <h3 className='card-price-text text-lg'>{Product.price}</h3>
                      </div>
                    ) : null}
                    <div className='flex my-1 justify-between items-center text-sm'>
                      <p className='card-location'>
                        <strong>{Product.location || Product.coverage}</strong>
                      </p>
                      <p>
                        <strong>{Product.person || Product.status}</strong>
                      </p>
                    </div>
                    {Product.title ? (
                      <div className='flex my-1 justify-between items-center text-sm'>
                        <p className='card-brand'>
                          <strong>{Product.brand}</strong>
                        </p>
                        <p className='card-brand text-[#98FB98]'>
                          <strong>{Product.condition}</strong>
                        </p>
                      </div>
                    ) : (
                      <div className='flex my-1 justify-between items-center text-sm'>
                        <div className='text-[8px] flex flex-col gap-1'>
                          {Product.price1} {Product.service1}
                        </div>
                        <div className='text-[8px] flex flex-col gap-1'>
                          {Product.price2} {Product.service2}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <NavLink onClick={addWishlist} className='btn btn-secondary text-[10px] flex gap-1'>
                {buttonloading ? (<div><Buttonloader/></div>) : ('Add to Wishlist')}
                 <FaHeart className='wishlist-react-icons' />
                </NavLink>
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
  const [buttonloading, setButtonloading] = useState(false);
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
//           <div className='card-person'>{Product.person || Product.status}</div>
//          <div className='flex gap-2'>
//          <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
//           <div><h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
//             <p className="card-text">{truncatedDescription}</p>
//             <div className='product-price d-flex gap-2 align-items-center'>
//               <TbCurrencyNaira className='naira' />
//               <h3 className="card-price-text text-2xl">{Product.price}</h3>
//             </div>
//             <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
//             <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
//             <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p></div>
//          </div>
//           <div className="card-body">
            
// <div className='flex justify-between'>
//               <button onClick={moveForward} className="btn bg-bg-[#FEBD69]">View Product</button>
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
    setButtonloading(true)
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
      setButtonloading(false)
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
    <div className='card-person'>{Product.person || Product.status}</div>
    <div onClick={moveForward} className='flex gap-2'>
      <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
      <div>
        <h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
        <p className="card-text">{truncatedDescription}</p>
        <div className='product-price d-flex gap-2 align-items-center'>
          <TbCurrencyNaira className='naira' />
          <h3 className="card-price-text text-2xl">{Product.price}</h3>
        </div>
        <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
        <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
        <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
      </div>
    </div>
    <div className="card-body">
      <div className='flex justify-between'>
        <button onClick={moveForward} className="btn bg-bg-[#FEBD69]">View Product</button>
        <NavLink onClick={addWishlist} className="btn btn-secondary">{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}</NavLink>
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
  const [buttonloading, setButtonloading] = useState(false);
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
    const deleteButton= {border: "1px solid #8B0000", borderRadius: "5px"}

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
    setButtonloading(true)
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
        setButtonloading(false)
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
      <div  className='product-card w-[40%] text-sm max-lg:w-[95%] flex justify-center items-center  p-1 max-lg:m-0 max-lg:p-0' key={Product._id}>
    <div className='w-[50%]' onClick={moveForward}>
      <img src={Product.images[0]} className="card-img-top" alt="image" />
    </div>
    <div className="card-body">
      <h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
      <div className='product-price d-flex gap-1 text-[#FEBD69]'>
        <TbCurrencyNaira className='wishlist-naira' />
        <h3 className="card-price-text text-sm">{Product.price}</h3>
      </div>
      <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
      <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
      <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
      <div className='flex justify-between items-center'>
        <button onClick={moveForward} className="text-[8px] bg-[#FEBD69] rounded-md p-1 "><strong>View Product</strong></button>
        <button onClick={deleteWishlist} className="text-[8px] p-1 mx-2"style={deleteButton}><strong>{buttonloading ? (<div><Buttonloader/></div>) : ('Delete Product')}
        </strong></button>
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
  const [buttonloading, setButtonloading] = useState(false);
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
    const truncatedDescription = truncateDescription(Product.description,15);

    const moveForward = async()=>{
     
      await  localStorage.setItem('fullproduct', JSON.stringify(Product));
       console.log(Product)
    await navigate(`/trendingproductpage/${Product?._id}/${Product?.title}`);
   }

   const deleteWishlist = async () => {
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
    setButtonloading(true)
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
        setButtonloading(false)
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
      <div onClick={moveForward} className='product-card w-[100%] flex gap-2 justify-center items-center text-[10px]' key={Product._id}>
  <div className="mb-3 flex relative items-center">
    <div className='card-person'>{Product.person || Product.status}</div>
    <div className='w-[30%]'>
      <img src={Product.images[0]} className="card-img-top" alt="image" />
    </div>
    <div className="card-body">
      <h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
      <p className="card-text">{truncatedDescription}</p>
      <div className='product-price d-flex gap-2 align-items-center justify-center'>
        <TbCurrencyNaira className='naira' />
        <h3 className="card-price-text text-2xl">{Product.price}</h3>
      </div>
      <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
      <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
      <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
      <button onClick={deleteWishlist} className="btn border border-[#8B0000] text-[12px]">{buttonloading ? (<div><Buttonloader/></div>) : ('Delete Product')}
      </button>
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
  const [showModal, setShowModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState('');
  const [copiedLinkId, setCopiedLinkId] = useState('');
  const [copiedLinkTitle, setCopiedLinkTitle] = useState('');
  const [buttonLoading, setButtonLoading] = useState(false);
  const accessedToken = JSON.parse(localStorage.getItem('userData'));
  const yourProductCard = JSON.parse(localStorage.getItem('yourproductscard'));

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const sendYourProducts = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });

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

  if (accessedToken && accessedToken.accessToken) {
    setAuthToken(accessedToken.accessToken);
  }

  const handleCopyLink = (link, ID, title) => {
    navigator.clipboard.writeText(link).then(() => {
      setCopiedLink(link);
      setCopiedLinkId(ID);
      setCopiedLinkTitle(title);
      setShowModal(true);
      setTimeout(() => {
        setShowModal(false);
      }, 4000); // Hide modal after 4 seconds
    }).catch((err) => {
      console.error('Failed to copy: ', err);
    });
  };

  const truncateDescription = (description, length) => {
    return description.length > length ? description.substring(0, length) + '...' : description;
  };

  if (yourProductCard && yourProductCard.length > 0) {
    return yourProductCard.map((Product) => {
      const truncatedDescription = truncateDescription(Product.description, 25);
      const DELETE_PRODUCT_API_KEY = `https://campusbuy.onrender.com/deleteproduct/${Product._id}`;
      const GET_YOURPRODUCTS_API_KEY = "https://campusbuy.onrender.com/getyourproduct";

      const moveForward = async () => {
        await localStorage.setItem('editproduct', JSON.stringify(Product));
        console.log(Product);
        await navigate(`/yourproductspage/${Product._id}/${Product.title}`);
      };

      const deleteProduct = async () => {
        const accessedToken = JSON.parse(localStorage.getItem('userData'));
        setButtonLoading(true);
        console.log(Product._id);

        if (!accessedToken) {
          setTimeout(() => {
            navigate('/signin');
          }, 3000);
        } else {
          try {
            const response = await axiosInstance.delete(DELETE_PRODUCT_API_KEY);
            setButtonLoading(false);
            const getYourProducts = await axiosInstance.get(GET_YOURPRODUCTS_API_KEY);
            setButtonLoading(false);
            await localStorage.setItem("yourproductscard", JSON.stringify(getYourProducts.data));
            sendYourProducts('Yourproducts');
            await navigate(`/mainpage/${accessedToken.id}`);

            alert("Deleted that Product!");
            console.log(response.data);
          } catch (error) {
            console.error('Error deleting your product:', error);
          }
        }
      };

      const productLink = `https://campusify.net/productpage/${Product._id}`;

      return (
        <div className='product-card w-[40%] text-sm max-lg:w-[95%] flex justify-center items-center p-1 max-lg:m-0 max-lg:p-0' key={Product._id}>
          <div className='w-[50%]' onClick={moveForward}>
            <img src={Product.images[0]} className="card-img-top" alt="Product" />
          </div>
          <div className="card-body">
            <h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
            <div className='product-price d-flex gap-1 text-[#FEBD69]'>
              <TbCurrencyNaira className='wishlist-naira' />
              <h3 className="card-price-text text-sm">{Product.price}</h3>
            </div>
            <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
            <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
            <p className="card-condition"><strong>Condition:</strong> {Product.condition}</p>
            <div className='flex justify-between items-center'>
              <button onClick={deleteProduct} className="text-[8px] p-1 mx-2" style={{ border: "1px solid #8B0000", borderRadius: "5px" }}><strong>{buttonLoading ? (<div><Buttonloader /></div>) : ('Delete Product')}</strong></button>
              <button onClick={() => handleCopyLink(productLink, Product._id, Product.title || Product.name)} className="text-[8px] bg-[#FEBD69] rounded-md p-1 mx-2"><strong>{showModal && copiedLinkId === Product._id? (<div><Buttoncopy /></div>) : ('Copy Link')}</strong></button>
            </div>
          </div>
        </div>
      );
    });
  } else {
    return (
      <div>No products available</div>
    );
  }
};


export const Yourproductsmobilecards = () => {


  const yourProductCard = JSON.parse(localStorage.getItem('yourproductscard'));

    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const navigate= useNavigate();
  const [buttonloading, setButtonloading] = useState(false);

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
  await navigate(`/yourproductspage/${Product?._id}/${Product?.title}`);
 }

 const deleteProduct = async () => {
  const accessedToken = JSON.parse(localStorage.getItem('userData'));
  setButtonloading(true)
console.log(Product._id)
  if (!accessedToken) {
    setTimeout(() => {
      navigate('/signin');
    }, 3000);
  } else {
    try {
      
      
      const response = await axiosInstance.delete(DELETE_PRODUCT_API_KEY);
      setButtonloading(false)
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
      <div onClick={moveForward} className='product-card w-[100%] flex gap-2 justify-center items-center text-[10px]' key={Product._id}>
  <div className="mb-3 flex gap-3 relative items-center">
    <div className='card-person'>{Product.person || Product.status}</div>
    <div className='w-[20%]'>
      <img src={Product.images[0]} className="card-img-top" alt="image" />
    </div>
    <div className="card-body">
      <h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
      <p className="card-text">{truncatedDescription}</p>
      <div className='product-price d-flex gap-2 align-items-center justify-center'>
        <TbCurrencyNaira className='naira' />
        <h3 className="card-price-text text-2xl">{Product.price}</h3>
      </div>
      <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
      <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
      <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
      <div className='flex justify-between'>
        <button onClick={moveForward} className="btn bg-bg-[#FEBD69]">View Product</button>
        <button onClick={deleteProduct} className="btn border border-[#8B0000]">{buttonloading ? (<div><Buttonloader/></div>) : ('Delete Product')}
</button>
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


// export const Conversations = () => {  
 
//   const conversation = JSON.parse(localStorage.getItem('conversationscard'));
// console.log(conversation)
//    const accessedToken =   JSON.parse(localStorage.getItem('userData'));
//   const navigate= useNavigate();
// const [buttonloading, setButtonloading] = useState(false);

//   const dispatch = useDispatch();
//   const sendConversations= (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
//   const sendConversationId = (conversationId) => dispatch({ type: 'GET_CONVERSATION_ID', conversationId });

//   const axiosInstance = axios.create({
//     baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
//     headers: {
//       'Content-Type': 'application/json',
//       // Other default headers can be added here
//     },
//   });
  
//   // Function to set JWT token in the headers
//   const setAuthToken = (token) => {
//     if (token) {
//       axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//     } else {
//       delete axiosInstance.defaults.headers.common['Authorization'];
//     }
//   };
  
//   // Use this function to set the token when the user logs in or the token is available
//   if (accessedToken && accessedToken.accessToken){
//     setAuthToken(accessedToken.accessToken);
//   }
//   // Now, you can use axiosInstance for your requests with the token included in the headers

//     if(conversation && conversation.length > 0){
    
//     return conversation.map((conversations) => {
//         const truncatedDescription = truncateDescription(conversations.conversation[0].message,15);
//         const truncatedDate = truncateDescription(conversations.conversation[0].createdAt,10);
//         const DELETE_CONVERSATION_API_KEY= `https://campusbuy.onrender.com/deleteconversation/${conversations._id}`;  
//            const GET_CONVERSATIONS_API_KEY= "https://campusbuy.onrender.com/getconversations";
    

//         const moveForward = async()=>{
         
//         await  localStorage.setItem('newmessage', JSON.stringify(conversations));
//       await navigate(`/newconversationpage/${conversations?._id}`);
//       sendConversationId(conversations._id)

//      }
    
//      const deleteConversation = async () => {
//       const accessedToken = JSON.parse(localStorage.getItem('userData'));
//     console.log(conversations._id)
//       if (!accessedToken) {
//         setTimeout(() => {
//           navigate('/signin');
//         }, 3000);
//       } else {
//         try {
          
          
//           const response = await axiosInstance.delete(DELETE_CONVERSATION_API_KEY);
//           const getConversations = await axiosInstance.get(GET_CONVERSATIONS_API_KEY)
//           await localStorage.setItem("conversationscard", JSON.stringify(getConversations.data));
//           sendConversations('Messages')
//           await navigate((`/mainpage/${accessedToken.id}`))
    
//           alert("Deleted that Conversation!");
//           console.log(response.data);
//         } catch (error) {
//           console.error('Error deleting your conversation:', error);
//         }
//       }
//     };    
//         return (
//            <div>
//             <div  onClick={moveForward} className='product-card max-lg:hidden w-[100%]   justify-center items-center  m-2 p-2 ' key={conversations._id}>
          
//           <div className=" mb-3 flex gap-3 relative justify-center items-center">
//             <button onClick={deleteConversation} className="btn border border-[#8B0000]">{buttonloading ? (<div><Buttonloader/></div>) : ('Delete Product')}
//               <h5 className="card-title"><strong>{accessedToken.firstname === conversations.conversation[0].sender ? conversations.conversation[0].receiver : conversations.conversation[0].sender}</strong></h5>
//               <p className="card-text">{truncatedDescription}</p>
//               <p className="card-text">{truncatedDate}</p>                    
//           </div>  
//         </div>
//         <div  onClick={moveForward} className='hidden max-lg:block  product-card  w-[95%]  justify-center items-center ' key={conversations._id}>
//              <div className=" mb-3 flex gap-3 relative justify-center items-center">
// <div className='flex item-start justify-center'><button onClick={deleteConversation} className="btn border border-[#8B0000]"><span className='text-sm'>{buttonloading ? (<div><Buttonloader/></div>) : ('Delete Product')}
// <div className='flex flex-col gap-2'><h5 className="card-title"><strong>{accessedToken.firstname === conversations.conversation[0].sender ? conversations.conversation[0].receiver : conversations.conversation[0].sender}</strong></h5>
//                  <p className="card-text text-sm">{truncatedDescription}</p>
//   </div>
//                  <p className="card-text text-sm">{truncatedDate}</p>
//              </div>
//            </div>
//            </div>
//         );
   
//   });

// }else{
//   return(
//     <div>No messages available</div>
//   )
// }
// };


// export const Conversations = () => {
//   const conversation = JSON.parse(localStorage.getItem('conversationscard'));
//   const accessedToken = JSON.parse(localStorage.getItem('userData'));
//   const navigate = useNavigate();
//   const [buttonloading, setButtonloading]= useState(false);
//   const dispatch = useDispatch();
//   const sendConversations = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
//   const sendConversationId = (conversationId) => dispatch({ type: 'GET_CONVERSATION_ID', conversationId });

//   const Unread = {
//     fontWeight: "bold",
//   }
//   const avatar= {
//     borderRadius: '50%',
//     border: "3px solid #5D1523",
//     width: "50%",
//   }

//   // Axios instance creation
//   const axiosInstance = axios.create({
//     baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
//     headers: {
//       'Content-Type': 'application/json',
//       // Other default headers can be added here
//     },
//   });

//   // Function to set JWT token in the headers
//   const setAuthToken = (token) => {
//     if (token) {
//       axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//     } else {
//       delete axiosInstance.defaults.headers.common['Authorization'];
//     }
//   };

//   // Use this function to set the token when the user logs in or the token is available
//   if (accessedToken && accessedToken.accessToken) {
//     setAuthToken(accessedToken.accessToken);
//   }

//   // Function to format date to month and year
//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
//   };

//   if (conversation && conversation.length > 0) {
//     let unreadCount = 0; // Initialize unread count

//     const sortedConversations = conversation.sort((a, b) => {
//       if (a.unread && !b.unread) {
//         return -1; // a comes before b
//       } else if (!a.unread && b.unread) {
//         return 1; // b comes before a
//       } else {
//         return 0; // keep the order unchanged
//       }
//     });

//     const conversationElements = sortedConversations.map((conversations) => {
//       const chats = conversations.conversation.length - 1;
//       if (conversations.unread && accessedToken.firstname === conversations.conversation[chats].receiver) {
//         unreadCount++; // Increment unread count
//       }

//       const truncatedDescription = truncateDescription(conversations.conversation[0].message, 6);
//       const formattedDate = formatDate(conversations.conversation[0].createdAt);
//       const DELETE_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/deleteconversation/${conversations._id}`;
//       const READ_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/createreadmessages/${conversations._id}`;
//       const GET_CONVERSATIONS_API_KEY = "https://campusbuy.onrender.com/getconversations";

//       const moveForward = async () => {
//         await localStorage.setItem('newmessage', JSON.stringify(conversations));
//         await navigate(`/newconversationpage/${conversations?._id}`);
//         sendConversationId(conversations._id);
//         const response = await axiosInstance.put(READ_CONVERSATION_API_KEY);
//         console.log(response.data)
//       };

//       const deleteConversation = async () => {
//         const accessedToken = JSON.parse(localStorage.getItem('userData'));
//         console.log(conversations._id)
//         if (!accessedToken) {
//           setTimeout(() => {
//             navigate('/signin');
//           }, 3000);
//         } else {
//           try {
//             const response = await axiosInstance.delete(DELETE_CONVERSATION_API_KEY);
//             const getConversations = await axiosInstance.get(GET_CONVERSATIONS_API_KEY)
//             await localStorage.setItem("conversationscard", JSON.stringify(getConversations.data));
//             sendConversations('Messages')
//             await navigate((`/mainpage/${accessedToken.id}`))
//             alert("Deleted that Conversation!");
//             console.log(response.data);
//           } catch (error) {
//             console.error('Error deleting your conversation:', error);
//           }
//         }
//       };
      
//       return (
//         <div style={conversations.unread && accessedToken.firstname === conversations.conversation[chats].receiver ? Unread : null}>
//           <div style={{borderBottom:'1px solid black', marginBottom:'10px'}} onClick={moveForward} className='product-card flex gap-1 max-lg:hidden w-[100%] justify-start items-center ' key={conversations._id}>
//   {accessedToken && accessedToken.image && accessedToken.image[0] ? (
//       <div className='flex gap-1 justify-center items-center w-[60%]'>
//       <img src={accessedToken.image[0]} alt="Avatar" style={avatar} />
//       <strong className="text-sm"><p>{accessedToken.firstname === conversations.conversation[0].sender ? conversations.conversation[0].receiver : conversations.conversation[0].sender}</p></strong>
// </div>
//   ) : (
//       <MdAccountCircle className="w-[50%] text-[3.5rem] text-[#FEBD69]" />
//   )}
//               <p className="text-[10px] w-[30%]">{truncatedDescription}</p>
//               <div className='flex flex-col gap-2'>
//               <p className="text-[8px]">{formattedDate}</p>
//               <div>
//               </div>
//               </div>
//           </div>
//           <div onClick={moveForward} className='hidden max-lg:block product-card w-[95%] justify-center items-center ' key={conversations._id}>
//             <div className=" mb-3 flex gap-3 relative justify-center items-center">
//               <div className='flex item-start justify-center'><button onClick={deleteConversation} className="btn border border-[#8B0000]"><span className='text-sm'>{buttonloading ? (<div><Buttonloader/></div>) : ('Delete Product')}
// </span></button></div>
//               <div className='flex flex-col gap-2'>
//                 <h5 className="card-title"><p>{accessedToken.firstname === conversations.conversation[0].sender ? conversations.conversation[0].receiver : conversations.conversation[0].sender}</p></h5>
//                 <p className="card-text text-sm">{truncatedDescription}</p>
//               </div>
//               <p className="card-text text-[5px]">{formattedDate}</p>
//             </div>
//           </div>
//         </div>
//       );
//     });

//     // Store unread count in local storage
//     localStorage.setItem('messagenotice', unreadCount.toString());
// const messageNotice = JSON.parse(localStorage.getItem('messagenotice'))
// console.log(messageNotice)
//     return conversationElements;
//   } else {
//     return (
//       <div>No messages available</div>
//     );
//   }
// };
export const Conversations = () => {
  const conversation = JSON.parse(localStorage.getItem('conversationscard'));
  const accessedToken = JSON.parse(localStorage.getItem('userData'));
  const navigate = useNavigate();
  const [buttonloading, setButtonloading] = useState(false);
  const dispatch = useDispatch();
  const sendConversations = (activePage) => dispatch({ type: 'GET_ACTIVEPAGE', activePage });
  const sendConversationId = (conversationId) => dispatch({ type: 'GET_CONVERSATION_ID', conversationId });
  console.log(conversation)
  const Unread = {
    fontWeight: "bold",
  };
  const avatar = {
    borderRadius: '50%',
    border: "3px solid #5D1523",
    width: "50%",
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

  if (accessedToken && accessedToken.accessToken) {
    setAuthToken(accessedToken.accessToken);
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const truncateDescription = (description, wordLimit) => {
    const words = description.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : description;
  };

  if (conversation && conversation.length > 0) {
    let unreadCount = 0;

    const sortedConversations = conversation.sort((a, b) => {
      if (a.unread && !b.unread) {
        return -1;
      } else if (!a.unread && b.unread) {
        return 1;
      } else {
        return 0;
      }
    });


    const conversationElements = sortedConversations.map((conversations) => {
      const chats = conversations.length ? conversations.length - 1 : 0;
      if (conversations.unread && accessedToken.firstname === conversations[chats]?.receiver) {
        unreadCount++;
      }

      const truncatedDescription = truncateDescription(conversations?.message || '', 6);
      const formattedDate = formatDate(conversations?.createdAt || '');
      const DELETE_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/deleteconversation/${conversations._id}`;
      const READ_CONVERSATION_API_KEY = `https://campusbuy.onrender.com/createreadmessages/${conversations._id}`;
      const GET_CONVERSATIONS_API_KEY = "https://campusbuy.onrender.com/getconversations";

      const moveForward = async () => {
        await localStorage.setItem('newmessage', JSON.stringify(conversations));
        await navigate(`/newconversationpage/${conversations?._id}`);
        sendConversationId(conversations._id);
        const response = await axiosInstance.put(READ_CONVERSATION_API_KEY);
        console.log(response.data);
      };

      const deleteConversation = async () => {
        if (!accessedToken) {
          setTimeout(() => {
            navigate('/signin');
          }, 3000);
        } else {
          try {
            const response = await axiosInstance.delete(DELETE_CONVERSATION_API_KEY);
            const getConversations = await axiosInstance.get(GET_CONVERSATIONS_API_KEY);
            await localStorage.setItem("conversationscard", JSON.stringify(getConversations.data));
            sendConversations('Messages');
            await navigate((`/mainpage/${accessedToken.id}`));
            alert("Deleted that Conversation!");
            console.log(response.data);
          } catch (error) {
            console.error('Error deleting your conversation:', error);
          }
        }
      };

      return (
        <div key={conversations._id} style={conversations.unread && accessedToken.firstname === conversations[chats]?.receiver ? Unread : null}>
          <div style={{ borderBottom: '1px solid black', marginBottom: '10px' }} onClick={moveForward} className='product-card flex gap-1 max-lg:hidden w-[100%] justify-start items-center'>
            {accessedToken && accessedToken.image && accessedToken.image[0] ? (
              <div className='flex gap-1 justify-center items-center w-[60%]'>
                <img src={accessedToken.image[0]} alt="Avatar" style={avatar} />
                <strong className="text-sm">
                  <p>{accessedToken.firstname === conversations?.sender ? conversations?.receiver : conversations?.sender}</p>
                </strong>
              </div>
            ) : (
              <MdAccountCircle className="w-[50%] text-[3.5rem] text-[#FEBD69]" />
            )}
            <p className="text-[10px] w-[30%]">{truncatedDescription}</p>
            <div className='flex flex-col gap-2'>
              <p className="text-[8px]">{formattedDate}</p>
              <div></div>
            </div>
          </div>
          <div onClick={moveForward} className='hidden max-lg:block product-card w-[95%] justify-center items-center'>
            <div className=" mb-3 flex gap-3 relative justify-center items-center">
              <div className='flex item-start justify-center'><button onClick={deleteConversation} className="btn border border-[#8B0000]"><span className='text-sm'>{buttonloading ? (<div><Buttonloader /></div>) : ('Delete Product')}</span></button></div>
              <div className='flex flex-col gap-2'>
                <h5 className="card-title"><p>{accessedToken.firstname === conversations?.sender ? conversations?.receiver : conversations?.sender}</p></h5>
                <p className="card-text text-sm">{truncatedDescription}</p>
              </div>
              <p className="card-text text-[5px]">{formattedDate}</p>
            </div>
          </div>
        </div>
      );
    });

    localStorage.setItem('messagenotice', unreadCount.toString());
    const messageNotice = JSON.parse(localStorage.getItem('messagenotice'));
    console.log(messageNotice);
    return conversationElements;
  } else {
    return (
      <div>No messages available</div>
    );
  }
};






export const Mystorecard = () => {

  const navigate= useNavigate();
  const [buttonloading, setButtonloading] = useState(false);
  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  const wishlistButton= {border: "1px solid #FEBD69", borderRadius: "5px"}

  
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
  
  const trendingProducts = JSON.parse(localStorage.getItem('yourproductscard'));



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
      setButtonloading(true)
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
        setButtonloading(false)
        alert("Added to wishlist!");
        console.log(response.data);
      } catch (error) {
        console.error('Error adding to wishlist:', error);
      }
    }
  };

      return (
        <div  className='product-card w-[40%] text-sm max-lg:w-[95%] flex justify-center items-center  p-1 max-lg:m-0 max-lg:p-0' key={Product._id}>
        <div className='w-[50%]' onClick={moveForward}>
          <img src={Product.images[0]} className="card-img-top" alt="image" />
        </div>
        <div className="card-body">
          <h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
          <div className='product-price d-flex gap-1 text-[#FEBD69]'>
            <TbCurrencyNaira className='wishlist-naira' />
            <h3 className="card-price-text text-sm">{Product.price}</h3>
          </div>
          <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
          <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
          <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
          <div className='flex justify-between items-center'>
            <button onClick={moveForward} className="text-[8px] bg-[#FEBD69] rounded-md p-1 "><strong>View Product</strong></button>
            <button onClick={addWishlist} className="text-[8px] p-1 mx-2"style={wishlistButton}><strong>{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}
            </strong></button>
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

export const Mobilemystorecard = () => {

  const navigate= useNavigate();
  const [buttonloading, setButtonloading] = useState(false);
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
  
  
  
   const searchedProducts = JSON.parse(localStorage.getItem('yourproductscard'));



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
//           <div className='card-person'>{Product.person || Product.status}</div>
//          <div className='flex gap-2'>
//          <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
//           <div><h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
//             <p className="card-text">{truncatedDescription}</p>
//             <div className='product-price d-flex gap-2 align-items-center'>
//               <TbCurrencyNaira className='naira' />
//               <h3 className="card-price-text text-2xl">{Product.price}</h3>
//             </div>
//             <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
//             <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
//             <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p></div>
//          </div>
//           <div className="card-body">
            
// <div className='flex justify-between'>
//               <button onClick={moveForward} className="btn bg-bg-[#FEBD69]">View Product</button>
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
    setButtonloading(true)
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
      setButtonloading(false)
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
    <div className='card-person'>{Product.person || Product.status}</div>
    <div onClick={moveForward} className='flex gap-2'>
      <div><img src={Product.images[0]} className="card-img-top" alt="..." /></div>
      <div>
        <h5 className="card-title"><strong>{Product.title || Product.name}</strong></h5>
        <p className="card-text">{truncatedDescription}</p>
        <div className='product-price d-flex gap-2 align-items-center'>
          <TbCurrencyNaira className='naira' />
          <h3 className="card-price-text text-2xl">{Product.price}</h3>
        </div>
        <p className="card-location"><strong>Location:</strong> {Product.location || Product.coverage}</p>
        <p className="card-brand"><strong>Brand:</strong> {Product.brand}</p>
        <p className="card-brand"><strong>Condition:</strong> {Product.condition}</p>
      </div>
    </div>
    <div className="card-body">
      <div className='flex justify-between'>
        <button onClick={moveForward} className="btn bg-bg-[#FEBD69]">View Product</button>
        <NavLink onClick={addWishlist} className="btn btn-secondary">{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}
        </NavLink>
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




export const Categoriescards = () => {

  const navigate= useNavigate();
  const [buttonloading, setButtonloading] = useState(false);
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
        setButtonloading(true)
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
            setButtonloading(false)
            alert('Added to wishlist!');
            console.log(response.data);
          } catch (error) {
            console.error('Error adding to wishlist:', error);
          }
        }
      };

      return (
        <div className='product-card flex m-3 w-[25%] max-lg:w-[95%] max-lg:flex-col border-2 border-[#FFD700]' key={Product._id}>
  <div className='card p-2 justify-center items-center bg-[#222121]'>
    <div onClick={moveForward}>
      <img src={Product.images[0]} className='card-img-top' alt='...' width={70} />
      <div className='card-body text-sm text-white bg-[#222121] text-center'>
        <h5 className='card-title'>
          <strong>{Product.title || Product.name}</strong>
        </h5>
        <div className='product-price d-flex gap-1 align-items-center justify-center'>
          <TbCurrencyNaira className='naira' />
          <h3 className='card-price-text text-lg'>{Product.price}</h3>
        </div>
        <div className='flex my-1 justify-between items-center text-sm'>
          <p className='card-location'>
            <strong>{Product.location || Product.coverage}</strong> 
          </p>
          <p className=''>
            <strong>{Product.person || Product.status}</strong> 
          </p>
        </div>
        <div className='flex my-1 justify-between items-center text-sm'>
          <p className='card-brand'>
            <strong>{Product.brand}</strong> 
          </p>
          <p className='card-brand text-[#98FB98]'>
            <strong>{Product.condition}</strong> 
          </p>
        </div>
      </div>
    </div>
    <NavLink onClick={addWishlist} className='btn btn-secondary text-[10px] flex gap-1'>
      <p>{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}</p> <FaHeart className='wishlist-react-icons' />
    </NavLink>
  </div>
</div>

      );
    })
  : null;

return Productcard;

  }

  export const Mobilecategoriescards = () => {
    const navigate = useNavigate();
    const [buttonloading, setButtonloading]= useState(false);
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
            setButtonloading(true)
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
                setButtonloading(false)
                alert('Added to wishlist!');
                console.log(response.data);
              } catch (error) {
                console.error('Error adding to wishlist:', error);
              }
            }
          };
  
          return (
           <div className='product-card m-1 p-1' key={Product._id}>
  <div className='card mb-3'>
    <div className='card-person'>{Product.person || Product.status}</div>
    <div onClick={moveForward} className='flex gap-2'>
      <div>
        <img src={Product.images[0]} className='card-img-top' alt='...' />
      </div>
      <div>
        <h5 className='card-title'>
          <strong>{Product.title || Product.name}</strong>
        </h5>
        <p className='card-text'>{truncatedDescription}</p>
        <div className='product-price d-flex gap-2 align-items-center'>
          <TbCurrencyNaira className='naira' />
          <h3 className='card-price-text text-2xl'>{Product.price}</h3>
        </div>
        <p className='card-location'>
          <strong>Location:</strong> {Product.location || Product.coverage}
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
        <button onClick={moveForward} className='btn bg-bg-[#FEBD69]'>
          View Product
        </button>
        <NavLink onClick={addWishlist} className='btn btn-secondary'>
        {buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}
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
  


  // export const Sellerproductcard = () => {

  //   const navigate= useNavigate();
  // const [buttonloading, setButtonloading] = useState(false);
  //   const accessedToken =   JSON.parse(localStorage.getItem('userData'));
    
  //   const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
  //   const axiosInstance = axios.create({
  //     baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
  //     headers: {
  //       'Content-Type': 'application/json',
  //       // Other default headers can be added here
  //     },
  //   });
    
  //   // Function to set JWT token in the headers
  //   const setAuthToken = (token) => {
  //     if (token) {
  //       axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  //     } else {
  //       delete axiosInstance.defaults.headers.common['Authorization'];
  //     }
  //   };
    
  //   // Use this function to set the token when the user logs in or the token is available
  //   if (accessedToken && accessedToken.accessToken){
  //     setAuthToken(accessedToken.accessToken);
  //   }  
  //   // Now, you can use axiosInstance for your requests with the token included in the headers
    
  //   const trendingProducts = JSON.parse(localStorage.getItem('trendingproducts'));
  
  
  
  //   if (trendingProducts && trendingProducts.length > 0) {
  
  //     const Productcard = trendingProducts.map((Product) => {
  //       const truncatedDescription = truncateDescription(Product.description,25);
  
  //       const moveForward = async()=>{
  //         await localStorage.setItem('product', JSON.stringify(Product._id));
  //         const product = await JSON.parse(localStorage.getItem('product'));
  //         console.log(product);
  //         const GET_PRODUCT_API_KEY= `https://campusbuy.onrender.com/getproduct/${product}`;
  
  //           const response = await axios.get(GET_PRODUCT_API_KEY);
  //         if (response.data){
  //          await  localStorage.setItem('mainproduct', JSON.stringify(response.data));
  //           console.log(response.data)      
  //         }
  //        await navigate(`/productpage/${Product?._id}/${Product?.title}`);
  //       }
  
  //      const addWishlist = async () => {
  //     const accessedToken = JSON.parse(localStorage.getItem('userData'));
    // setButtonloading(true)
  //     if (!accessedToken) {
  //       setTimeout(() => {
  //         navigate('/signin');
  //       }, 3000);
  //     } else {
  //       try {
  //         const formData = new FormData();
  //         formData.append('productId', Product._id);
  //         console.log(Product._id)
  
  //         const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
  
  //         alert("Added to wishlist!");
  //         console.log(response.data);
  //       } catch (error) {
  //         console.error('Error adding to wishlist:', error);
  //       }
  //     }
  //   };
  
  //       return (
  //         <div className='product-card  flex m-3 w-[25%] max-lg:w-[95%] max-lg:flex-col border-2 border-[#FFD700] ' key={Product._id}>
  //           <div  className='card p-2 justify-center items-center bg-[#222121] '>
  //             <div onClick={moveForward}>
  //             <img src={Product.images[0]} className='card-img-top' alt='...' width={70} />
  //             <div className='card-body text-sm text-white bg-[#222121] text-center'>
  //               <h5 className='card-title'>
  //                 <strong>{Product.title || Product.name}</strong>
  //               </h5>
  //               <div className='product-price d-flex gap-1 align-items-center justify-center'>
  //                 <TbCurrencyNaira className='naira' />
  //                 <h3 className='card-price-text text-lg'>{Product.price}</h3>
  //               </div>
  //               <div className='flex my-1 justify-between items-center text-sm '>
  //               <p className='card-location'>
  //                 <strong>{Product.location || Product.coverage}</strong> 
  //               </p>
  //               <p className=''>
  //                 <strong>{Product.person || Product.status}</strong> 
  //               </p>
  //               </div>
  //               <div className='flex my-1 justify-between items-center text-sm'>
  //               <p className='card-brand'>
  //                 <strong>{Product.brand}</strong> 
  //               </p>
  //               <p className='card-brand text-[#98FB98]'>
  //                 <strong>{Product.condition}</strong> 
  //               </p>
  //               </div>
  //               </div>
  //               </div>
  //                 <NavLink onClick={addWishlist} className='btn btn-secondary text-[10px] flex gap-1'>
  //                   <p>Add to Wishlist</p> <FaHeart className='wishlist-react-icons' />
  
  //                 </NavLink>
  //           </div>
  //         </div>
  //       );
  //     });
  
  //     return Productcard;
  //   } else {
  //     return (
  //       <div className="text-center">No Products found</div>
  //     );
  //   }
  // };

  export const Sellerproductcard = () => {
    const navigate = useNavigate();
    const [buttonloading, setButtonloading]= useState(false);
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
  
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 2, // Number of slides to show at a time
      slidesToScroll: 1, // Number of slides to scroll
      autoplay: true, // Add this line
      autoplaySpeed: 4000,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 576,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    };
  
    const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
    const axiosInstance = axios.create({
      baseURL: 'https://campusbuy.onrender.com',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  
    if (accessedToken && accessedToken.accessToken) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${accessedToken.accessToken}`;
    }
  
    const trendingProducts = JSON.parse(localStorage.getItem('trendingproducts'));
  
    if (!trendingProducts) {
      return null;
    }
  
    return (
      <div className="slider-wrapper">
  <Slider {...settings} className='w-[100%]'>
    {trendingProducts.map((Product) => {
      const truncatedDescription = truncateDescription(Product.description, 25);

      const moveForward = async () => {
        await localStorage.setItem('product', JSON.stringify(Product._id));
        const product = await JSON.parse(localStorage.getItem('product'));
        const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${product}`;

        const response = await axios.get(GET_PRODUCT_API_KEY);
        if (response.data) {
          await localStorage.setItem('fullproduct', JSON.stringify(response.data));
        }
        await navigate(`/trendingproductpage/${Product._id}/${Product.title || Product.name}`);
      };

      const addWishlist = async () => {
        const accessedToken = JSON.parse(localStorage.getItem('userData'));
        setButtonloading(true)
        if (!accessedToken) {
          setTimeout(() => {
            navigate('/signin');
          }, 3000);
        } else {
          try {
            const formData = new FormData();
            formData.append('productId', Product._id);

            const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
            setButtonloading(false)
            alert('Added to wishlist!');
          } catch (error) {
            console.error('Error adding to wishlist:', error);
          }
        }
      };

      return (
        <div className='product-card flex gap-2 w-[25%] max-lg:w-[95%] max-lg:flex-col border-2 border-[#FFD700]' key={Product._id}>
          <div className='card p-2 justify-center items-center bg-[#222121]'>
            <div onClick={moveForward}>
              <img src={Product.images[0]} className='card-img-top' alt='...' width={40} />
              <div className='text-[8px] text-white bg-[#222121] text-center'>
                <p className='card-title text-[8px]'>
                  <strong>{Product.title || Product.name}</strong>
                </p>
                <div className='product-price d-flex gap-1 align-items-center justify-center'>
                  <TbCurrencyNaira className='naira' />
                  <p className='card-price-text text-sm'>{Product.price}</p>
                </div>
                <div className='flex justify-between items-center text-[8px]'>
                  <p className='card-location'>
                    <strong>{Product.location || Product.coverage}</strong> 
                  </p>
                  <p>
                    <strong>{Product.person || Product.status}</strong> 
                  </p>
                </div>
                <div className='flex justify-between items-center text-[8px]'>
                  <p className='card-brand'>
                    <strong>{Product.brand}</strong> 
                  </p>
                  <p className='card-brand text-[#98FB98]'>
                    <strong>{Product.condition}</strong> 
                  </p>
                </div>
              </div>
            </div>
            <NavLink onClick={addWishlist} className='btn btn-secondary text-[10px] flex gap-1'>
              <p>{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}
              </p> <FaHeart className='wishlist-react-icons' />
            </NavLink>
          </div>
        </div>
      );
    })}
  </Slider>
</div>

    );
  };


  export const Otherproductcard = () => {
    const navigate = useNavigate();
    const [buttonloading, setButtonloading]= useState(false);
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
  
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 8, // Number of slides to show at a time
      slidesToScroll: 1, // Number of slides to scroll
      autoplay: true, // Add this line
      autoplaySpeed: 4000,
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 576,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    };
  
    const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';
    const axiosInstance = axios.create({
      baseURL: 'https://campusbuy.onrender.com',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  
    if (accessedToken && accessedToken.accessToken) {
      axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${accessedToken.accessToken}`;
    }
  
    const trendingProducts = JSON.parse(localStorage.getItem('trendingproducts'));
  
    if (!trendingProducts) {
      return null;
    }
  
    return (
      <div className="slider-wrapper">
  <Slider {...settings} className='w-[100%]'>
    {trendingProducts.map((Product) => {
      const truncatedDescription = truncateDescription(Product.description, 25);

      const moveForward = async () => {
        await localStorage.setItem('product', JSON.stringify(Product._id));
        const product = await JSON.parse(localStorage.getItem('product'));
        const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${product}`;

        try {
          const response = await axios.get(GET_PRODUCT_API_KEY);
          if (response.data) {
            await localStorage.setItem('fullproduct', JSON.stringify(response.data));
          }
          await navigate(`/trendingproductpage/${Product._id}/${Product.title || Product.name}`);
        } catch (error) {
          console.error('Error fetching product data:', error);
        }
      };

      const addWishlist = async () => {
        const accessedToken = JSON.parse(localStorage.getItem('userData'));
        setButtonloading(true)
        if (!accessedToken) {
          setTimeout(() => {
            navigate('/signin');
          }, 3000);
        } else {
          try {
            const formData = new FormData();
            formData.append('productId', Product._id);

            const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
            setButtonloading(false)
            alert('Added to wishlist!');
          } catch (error) {
            console.error('Error adding to wishlist:', error);
          }
        }
      };

      return (
        <div className='product-card flex gap-2 w-[25%] max-lg:w-[95%] max-lg:flex-col border-2 border-[#FFD700]' key={Product._id}>
          <div className='card p-2 justify-center items-center bg-[#222121]'>
            <div onClick={moveForward}>
              <img src={Product.images[0]} className='card-img-top' alt='...' width={40} />
              <div className='text-[8px] text-white bg-[#222121] text-center'>
                <p className='card-title text-[8px]'>
                  <strong>{Product.title || Product.name}</strong>
                </p>
                <div className='product-price d-flex gap-1 align-items-center justify-center'>
                  <TbCurrencyNaira className='naira' />
                  <p className='card-price-text text-sm'>{Product.price}</p>
                </div>
                <div className='flex justify-between items-center text-[8px]'>
                  <p className='card-location'>
                    <strong>{Product.location || Product.coverage}</strong> 
                  </p>
                  <p>
                    <strong>{Product.person || Product.status}</strong> 
                  </p>
                </div>
                <div className='flex justify-between items-center text-[8px]'>
                  <p className='card-brand'>
                    <strong>{Product.brand}</strong> 
                  </p>
                  <p className='card-brand text-[#98FB98]'>
                    <strong>{Product.condition}</strong> 
                  </p>
                </div>
              </div>
            </div>
            <NavLink onClick={addWishlist} className='btn btn-secondary text-[10px] flex gap-1'>
              <p>{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}
              </p> <FaHeart className='wishlist-react-icons' />
            </NavLink>
          </div>
        </div>
      );
    })}
  </Slider>
</div>

    );
  };