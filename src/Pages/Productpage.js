// import React, { useState, useEffect } from 'react';
// import {  useSelector } from 'react-redux';
// import { NavLink, Link, useNavigate, useParams } from 'react-router-dom';
// import images from '../Constants/images';
// import axios from 'axios';
// import { Callbackmodals, Messagemodals, Trendingmessagemodals } from '../Components/Productmodals';
// import { Mobileproductpage, Mobiletrendingproductpage } from '../Components/Mobileproductpage';
// import {Helmet} from 'react-helmet';
// import { Trendingproductscards, Productcard } from '../Components/Productcards';
// import { TbCurrencyNaira } from 'react-icons/tb';
// import { MdCancel } from 'react-icons/md';
// import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
// import{ Sellerproducts, Otherproducts } from '../Components/Trendingproducts.js';



// export const Trendingproductpage = () => {
//   const {id, title} = useParams()
//   const [modals, setModals] = useState(false);
//   const [callbackModals, setCallbackModals] = useState(false);

//   // Separate state variables for success messages
//   const [successMessage, setSuccessMessage] = useState(false);
//   const [callbackSuccessMessage, setCallbackSuccessMessage] = useState(false);


//   const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${id}`;

//   useEffect(() => {
//     const Reload = async()=> {
//       const response = await axios.get(GET_PRODUCT_API_KEY);
//       console.log(response.data);
//          await localStorage.setItem('fullproduct', JSON.stringify(response.data));
//         await localStorage.setItem('sellerproduct', JSON.stringify(response.data));   
//        navigate(`/trendingproductpage/${id}/${title}`)
//     }
//     Reload()
//   },[]);


//   const openSuccessMessage = () => {
//     setSuccessMessage('message sent!');
//   };

//   const closeSuccessMessage = () => {
//     setSuccessMessage(false);
//   };

//   const openCallbackSuccessMessage = () => {
//     setCallbackSuccessMessage('Call request sent!');
//   };

//   const closeCallbackSuccessMessage = () => {
//     setCallbackSuccessMessage(false);
//   };

//   const openModals = () => {
//     setModals(true);
//   };

//   const closeModals = () => {
//     setModals(false);
//   };

//   const openCallbackModals = () => {
//     setCallbackModals(true);
//   };

//   const closeCallbackModals = () => {
//     setCallbackModals(false);
//   };

//   const navigate= useNavigate();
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
  

//   const productState = JSON.parse(localStorage.getItem('fullproduct'));
//   console.log(productState)
  
//   const addWishlist = async () => {
//     const accessedToken = JSON.parse(localStorage.getItem('userData'));

//     if (!accessedToken) {
//       setTimeout(() => {
//         navigate('/signin');
//       }, 3000);
//     } else {
//       try {
//         const formData = new FormData();
//         formData.append('productId', productState._id);

//         const response = await axiosInstance.put(WISHLIST_API_KEY, formData);

//         alert("Added to wishlist!");
//         console.log(response.data);
//       } catch (error){
//         if(error.response){
//           if (error.response.status === 403) {
//             navigate('/signin')
//             }else {
//         console.error('Error creating your product:', error);
//       // Handle error as needed
//             }
//        }
//       }
//           }
//         };

  
  
  
//   const initialSelectedImage = productState ? productState.images[0] : null;
//   console.log(productState.images[0])
//   const [selectedImage, setSelectedImage] = useState(initialSelectedImage);
  
//   if (!productState) {
//     return (
//       <div>
//         <h2 className="text-center">Product not found</h2>
//       </div>
//     );
//   }
  

//   return (
//     <div className=" w-[100%] pt-[6rem] px-4 bg-[#0C0908]">
//       <Helmet>
//   {/* Other meta tags */}
//   <meta property="og:url" content="https://campusify.net/home" />
//   <meta property="og:title" content="Products: Buy and Sell Anything on Campus (Nigeria)" />
//   <meta
//     property="og:description"
//     content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
//   />
//   <meta property="og:image" content={productState.images[0]} />
//   {/* Add other Open Graph meta tags like og:site_name */}
//     <meta property="og:title" content="Campusify" />
//     <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
//     <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
//     <meta property="og:url" content="https://campusify.net/" />
//     <meta property="og:type" content="website" />

//     <meta name="twitter:card" content="summary_large_image" />
//     <meta name="twitter:title" content="Campusify" />
//     <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
//     <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
//     </Helmet>
//       <div className="row max-lg:hidden">
      

//         <div className="col-3 flex flex-col gap-2 ">
//         <div className="">
//             <img src={selectedImage} alt="big_image" width={500} />
//             </div>
//             <div className=" w-[100%] flex gap-2 ">
//           {Object.values(productState.images).map((image, index) => (
//             <div  className=""
//             key={index}
//             style={{
//               border: selectedImage === image ? '1px solid #FFD700' : 'transparent',
//             }}
//           >
//             <img
//               src={image}
//               width={70} 
//               alt="main_image"
//               className=""
//               onClick={() => setSelectedImage(image)}
//             />
//           </div>
//           ))}
//         </div> 
//         </div>

//         <div className="col-5 text-white">
//             <div className="my-2">
//               <h1 className=" text-2xl p-2">
//                 <strong>{productState.title || productState.name}</strong>
//               </h1>
//               <div className="my-2 flex flex-col gap-3 p-2 w-[80%]">
//               <div className=""><strong>Description: </strong> {productState.description}</div>
//                 <div className=""><strong>{productState.title ? "Details: ": "Terms "} </strong> {productState.details || productState.terms}</div>
//                 <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
//                 <div className=""><strong>{productState.title ? "Condition: ": "Area Coverage "} </strong> {productState.Condition || productState.coverage}</div>
//                 <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
//                 {productState.title ? (
//                   <div className='flex justify-between'>
//                 <div className=""><strong>Discount Price: </strong> <div className='flex flex-col gap-1'>{productState.promoPrice} <div className='text-[6px] text-gray-400'>{productState.promoQuantity}</div></div></div>
//                   <div className='flex gap-2'><strong>Price: </strong><div className="text-2xl flex gap-1 text-[#FFD700]">
//                     <TbCurrencyNaira className="naira" />
//                     <h3 className="card-price-text text-2xl">{productState.price}</h3>
//                 </div>
//                 </div>
//                 </div>
//                 ) : (
//                   <div className='my-2'>
//                   <strong className='my-2'>Our Catalog:</strong> 
//                   <div className='flex justify-between'>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service1}</strong> <p className='text-[6px]'>{productState.price1}</p>
//                   </div>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service2}</strong> <p className='text-[6px]'>{productState.price2}</p>
//                   </div>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service3}</strong> <p className='text-[6px]'>{productState.price3}</p>
//                   </div>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service4}</strong> <p className='text-[6px]'>{productState.price4}</p>
//                   </div> 
//                 </div>
//                 </div>
//                 )}
//                 <div className=""><strong>{productState.title ? "Color: ": "Duration "} </strong> {productState.color || productState.duration}</div>
//                 <div className=""><strong>{productState.title ? "Business Status: ": "Our Location "} </strong> {productState.person || productState.sellerLocation}</div>
//                 <div className="">{productState.title ? (
//                   <div><strong>Fault: </strong> {productState.fault}</div>) : null}</div>   
                
//               </div>
//           </div>
         
//         </div>
//         <div className="col-4 flex flex-col gap-4">
//         <div className='flex gap-2'>
//         <button onClick={addWishlist}  className="btn btn-primary">Add to Wishlist</button>
//         <button onClick={addWishlist}  className="btn btn-primary">Contact Seller</button>
//         <button onClick={addWishlist}  className="btn btn-primary">Safety tips</button>
//         </div>

//           <div className="text-center text-bold text-[#FFD700] text-2xl m-2 p-2">
//            <div> More products/services from this seller</div>
//         <div  className='w-[100%]'>
//         <Sellerproducts className=''/>
//       </div>
//           </div>
//         </div>
//         <div className=" w-[100%] text-center text-bold text-[#FFD700] text-2xl  p-2">
//            <div> More /services like this</div>
//         <div  className='m-2 border-2'>
//        <Otherproducts className='mb-4'/>

//       </div>
//           </div>
//       </div>
//       <div className="hidden max-lg:block">
//             <Mobiletrendingproductpage/>
//          </div>
//       <div className='container'>
//         <div className='w-[100%] my-4 text-2xl text-center max-lg:m-0 max-lg:text-xl  trending-products'>
//         <h2 className='my-2'>Other products you might like</h2>
//         <Trendingproductscards/>
//       </div>     
//       </div>
//     </div>
//   );
// };



// // export const Productpage = () => {
// //   const {id, title} = useParams()

// //   const [modals, setModals] = useState(false);
// //   const [callbackModals, setCallbackModals] = useState(false);

// //   // Separate state variables for success messages
// //   const [successMessage, setSuccessMessage] = useState(false);
// //   const [callbackSuccessMessage, setCallbackSuccessMessage] = useState(false);

// //   const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${id}`;

// //   useEffect(() => {
// //     const Reload = async()=> {
// //       const response = await axios.get(GET_PRODUCT_API_KEY);
// //       console.log(response.data);
// //         await localStorage.setItem('mainproduct', JSON.stringify(response));
// //         await localStorage.setItem('sellerproduct', JSON.stringify(response));
// //         navigate(`/productpage/${id}/${title}`)
// //     }
// //     Reload()
// //   },[]);



// //   const openSuccessMessage = () => {
// //     setSuccessMessage('message sent!');
// //   };

// //   const closeSuccessMessage = () => {
// //     setSuccessMessage(false);
// //   };

// //   const openCallbackSuccessMessage = () => {
// //     setCallbackSuccessMessage('Call request sent!');
// //   };

// //   const closeCallbackSuccessMessage = () => {
// //     setCallbackSuccessMessage(false);
// //   };

// //   const openModals = () => {
// //     setModals(true);
// //   };

// //   const closeModals = () => {
// //     setModals(false);
// //   };

// //   const openCallbackModals = () => {
// //     setCallbackModals(true);
// //   };

// //   const closeCallbackModals = () => {
// //     setCallbackModals(false);
// //   };

// //   const navigate= useNavigate();
// //   const accessedToken =   JSON.parse(localStorage.getItem('userData'));
  
// //   const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';

// //   const axiosInstance = axios.create({
// //     baseURL: 'https://campusbuy.onrender.com', // Replace with your API base URL
// //     headers: {
// //       'Content-Type': 'application/json',
// //       // Other default headers can be added here
// //     },
// //   });
  
// //   // Function to set JWT token in the headers
// //   const setAuthToken = (token) => {
// //     if (token) {
// //       axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
// //     } else {
// //       delete axiosInstance.defaults.headers.common['Authorization'];
// //     }
// //   };
  
// //   // Use this function to set the token when the user logs in or the token is available
// //   if (accessedToken && accessedToken.accessToken){
// //     setAuthToken(accessedToken.accessToken);
// //   }  
// //   // Now, you can use axiosInstance for your requests with the token included in the headers
  
  
// //   const productState = JSON.parse(localStorage.getItem('mainproduct'));
// //   console.log(productState)
// //   const initialSelectedImage = productState ? productState.images[0] : null;
// //   // console.log(productState.images[0])
// //   const [selectedImage, setSelectedImage] = useState(initialSelectedImage);


// //   const addWishlist = async () => {
// //     const accessedToken = JSON.parse(localStorage.getItem('userData'));

// //     if (!accessedToken) {
// //       setTimeout(() => {
// //         navigate('/signin');
// //       }, 3000);
// //     } else {
// //       try {
// //         const formData = new FormData();
// //         formData.append('productId', productState._id);

// //         const response = await axiosInstance.put(WISHLIST_API_KEY, formData);

// //         alert("Added to wishlist!");
// //         console.log(response.data);
// //       } catch (error){
// //         if(error.response){
// //           if (error.response.status === 403) {
// //             navigate('/signin')
// //             }else {
// //         console.error('Error creating your product:', error);
// //       // Handle error as needed
// //             }
// //        }
// //       }
// //           }
// //         };

  
// //   if (!productState) {
// //     return (
// //       <div>
// //         <h2 className="text-center">Product not found</h2>
// //       </div>
// //     );
// //   }
  

// //   return (
// //     <div className=" w-[100%] pt-[6rem] px-4 bg-[#0C0908]">
// //       <Helmet>
// //   {/* Other meta tags */}
// //   <meta property="og:url" content="https://campusify.net/home" />
// //   <meta property="og:title" content="Products: Buy and Sell Anything on Campus (Nigeria)" />
// //   <meta
// //     property="og:description"
// //     content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
// //   />
// //   <meta property="og:image" content={productState.images[0]} />
// //   {/* Add other Open Graph meta tags like og:site_name */}
// //     <meta property="og:title" content="Campusify" />
// //     <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
// //     <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
// //     <meta property="og:url" content="https://campusify.net/" />
// //     <meta property="og:type" content="website" />

// //     <meta name="twitter:card" content="summary_large_image" />
// //     <meta name="twitter:title" content="Campusify" />
// //     <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
// //     <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
// //     </Helmet>
// //       <div className="row max-lg:hidden">
      

// //         <div className="col-3 flex flex-col gap-2 ">
// //         <div className="">
// //             <img src={selectedImage} alt="big_image" width={500} />
// //             </div>
// //             <div className=" w-[100%] flex gap-2 ">
// //           {Object.values(productState.images).map((image, index) => (
// //             <div  className=""
// //             key={index}
// //             style={{
// //               border: selectedImage === image ? '1px solid #FFD700' : 'transparent',
// //             }}
// //           >
// //             <img
// //               src={image}
// //               width={70} 
// //               alt="main_image"
// //               className="mb-2"
// //               onClick={() => setSelectedImage(image)}
// //             />
// //           </div>
// //           ))}
// //         </div> 
// //         </div>

// //         <div className="col-5 text-white">
// //             <div className="my-2">
// //               <h1 className=" text-2xl p-2">
// //                 <strong>{productState.title}</strong>
// //               </h1>
// //               <div className="my-2 flex flex-col gap-3 p-2 w-[80%]">
// //               <div className=""><strong>Description: </strong> {productState.description}</div>
// //                 <div className=""><strong>Details: </strong> {productState.details}</div>
// //                 <div className=""><strong>Brand: </strong> {productState.brand}</div>
// //                 <div className=""><strong>Condition: </strong> {productState.condition}</div>
// //                 <div className=""><strong>Location: </strong> {productState.location}</div>
// //                 <div className='flex justify-between'>
// //                 <div className=""><strong>Available Stock: </strong> {productState.stock}</div>
// //                   <div className="text-2xl flex gap-2 text-[#FFD700]">
// //                     <TbCurrencyNaira className="naira" />
// //                     <h3 className="card-price-text text-2xl">{productState.price}</h3>
// //                 </div>
// //                 </div>
// //                 <div className=""><strong>Color: </strong> {productState.color}</div>
// //                 <div className=""><strong>Business Status: </strong> {productState.person}</div>
// //                 <div className=""><strong>Fault: </strong> {productState.fault}</div>   
                
// //               </div>
                         
            
                

// //           </div>
         
// //         </div>
// //         <div className="col-4 flex flex-col gap-4">
// //         <div className='flex gap-2'>
// //         <button onClick={addWishlist}  className="btn btn-primary">Add to Wishlist</button>
// //         <button onClick={addWishlist}  className="btn btn-primary">Contact Seller</button>
// //         <button onClick={addWishlist}  className="btn btn-primary">Safety tips</button>
// //         </div>

// //         <div className=" w-[100%] text-center text-bold text-[#FFD700] text-2xl  p-2">
// //            <div> More products like this</div>
// //         <div  className='m-2 border-2'>
// //        <Otherproducts className='mb-4'/>

// //       </div>
// //           </div>
// //         </div>
// //         <div className="text-center text-bold text-[#FFD700] text-2xl p-2">
// //            <div> More products like this</div>
// //         <div  className='w-[95%] border-2 '>
// //        <Otherproducts className='mb-4'/>

// //       </div>
// //           </div>
// //       </div>
// //       <div className="hidden max-lg:block">
// //             <Mobiletrendingproductpage/>
// //          </div>
// //       <div className='container'>
// //         <div className='w-[100%] my-4 text-4xl text-center max-lg:m-0 max-lg:text-xl  trending-products'>
// //         <h2>Other products you might like</h2>
// //       </div>     
// //       </div>
// //     </div>
// //   );
// // };

// export const Productpage = () => {
//   const { id, title } = useParams();
//   const navigate = useNavigate();
//   const [modals, setModals] = useState(false);
//   const [callbackModals, setCallbackModals] = useState(false);
//   const [successMessage, setSuccessMessage] = useState(false);
//   const [callbackSuccessMessage, setCallbackSuccessMessage] = useState(false);
//   const [productState, setProductState] = useState(null);
//   const [selectedImage, setSelectedImage] = useState(null);

//   const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${id}`;

//   useEffect(() => {
//     const Reload = async () => {
//       try {
//         const response = await axios.get(GET_PRODUCT_API_KEY);
//         const productData = response.data;
//         setProductState(productData);
//         setSelectedImage(productData.images ? productData.images[0] : null);
//         localStorage.setItem('mainproduct', JSON.stringify(productData));
//         localStorage.setItem('sellerproduct', JSON.stringify(productData));
//         navigate(`/productpage/${id}/${title}`);
//       } catch (error) {
//         console.error('Error fetching product data:', error);
//       }
//     };
//     Reload();
//   }, [id, title, navigate]);

//   const openSuccessMessage = () => setSuccessMessage('message sent!');
//   const closeSuccessMessage = () => setSuccessMessage(false);
//   const openCallbackSuccessMessage = () => setCallbackSuccessMessage('Call request sent!');
//   const closeCallbackSuccessMessage = () => setCallbackSuccessMessage(false);
//   const openModals = () => setModals(true);
//   const closeModals = () => setModals(false);
//   const openCallbackModals = () => setCallbackModals(true);
//   const closeCallbackModals = () => setCallbackModals(false);

//   const accessedToken = JSON.parse(localStorage.getItem('userData'));
//   const WISHLIST_API_KEY = 'https://campusbuy.onrender.com/addwishlist';

//   const axiosInstance = axios.create({
//     baseURL: 'https://campusbuy.onrender.com',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });

//   if (accessedToken && accessedToken.accessToken) {
//     axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${accessedToken.accessToken}`;
//   }

//   const addWishlist = async () => {
//     if (!accessedToken) {
//       setTimeout(() => navigate('/signin'), 3000);
//     } else {
//       try {
//         const formData = new FormData();
//         formData.append('productId', productState._id);
//         const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
//         alert("Added to wishlist!");
//         console.log(response.data);
//       } catch (error) {
//         if (error.response && error.response.status === 403) {
//           navigate('/signin');
//         } else {
//           console.error('Error creating your product:', error);
//         }
//       }
//     }
//   };

//   if (!productState) {
//     return (
//       <div>
//         <h2 className="text-center">Product not found</h2>
//       </div>
//     );
//   }

//   return (
//     <div className=" w-[100%] pt-[6rem] px-4 bg-[#0C0908]">
//       <Helmet>
//   {/* Other meta tags */}
//   <meta property="og:url" content="https://campusify.net/home" />
//   <meta property="og:title" content="Products: Buy and Sell Anything on Campus (Nigeria)" />
//   <meta
//     property="og:description"
//     content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
//   />
//   <meta property="og:image" content={productState.images[0]} />
//   {/* Add other Open Graph meta tags like og:site_name */}
//     <meta property="og:title" content="Campusify" />
//     <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
//     <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
//     <meta property="og:url" content="https://campusify.net/" />
//     <meta property="og:type" content="website" />

//     <meta name="twitter:card" content="summary_large_image" />
//     <meta name="twitter:title" content="Campusify" />
//     <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
//     <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
//     </Helmet>
//       <div className="row max-lg:hidden">
      

//         <div className="col-3 flex flex-col gap-2 ">
//         <div className="">
//             <img src={selectedImage} alt="big_image" width={500} />
//             </div>
//             <div className=" w-[100%] flex gap-2 ">
//           {Object.values(productState.images).map((image, index) => (
//             <div  className=""
//             key={index}
//             style={{
//               border: selectedImage === image ? '1px solid #FFD700' : 'transparent',
//             }}
//           >
//             <img
//               src={image}
//               width={70} 
//               alt="main_image"
//               className=""
//               onClick={() => setSelectedImage(image)}
//             />
//           </div>
//           ))}
//         </div> 
//         </div>

//         <div className="col-5 text-white">
//             <div className="my-2">
//               <h1 className=" text-2xl p-2">
//                 <strong>{productState.title || productState.name}</strong>
//               </h1>
//               <div className="my-2 flex flex-col gap-3 p-2 w-[80%]">
//               <div className=""><strong>Description: </strong> {productState.description}</div>
//                 <div className=""><strong>{productState.title ? "Details: ": "Terms "} </strong> {productState.details || productState.terms}</div>
//                 <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
//                 <div className=""><strong>{productState.title ? "Condition: ": "Area Coverage "} </strong> {productState.Condition || productState.coverage}</div>
//                 <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
//                 {productState.title ? (
//                   <div className='flex justify-between'>
//                 <div className=""><strong>Discount Price: </strong> <div className='flex flex-col gap-1'>{productState.promoPrice} <div className='text-[6px] text-gray-400'>{productState.promoQuantity}</div></div></div>
//                   <div className='flex gap-2'><strong>Price: </strong><div className="text-2xl flex gap-1 text-[#FFD700]">
//                     <TbCurrencyNaira className="naira" />
//                     <h3 className="card-price-text text-2xl">{productState.price}</h3>
//                 </div>
//                 </div>
//                 </div>
//                 ) : (
//                   <div className='my-2'>
//                   <strong className='my-2'>Our Catalog:</strong> 
//                   <div className='flex justify-between'>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service1}</strong> <p className='text-[6px]'>{productState.price1}</p>
//                   </div>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service2}</strong> <p className='text-[6px]'>{productState.price2}</p>
//                   </div>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service3}</strong> <p className='text-[6px]'>{productState.price3}</p>
//                   </div>
//                 <div className="flex flex-col gap-2 w-20%">
//                   <strong className='text-sm'>{productState.service4}</strong> <p className='text-[6px]'>{productState.price4}</p>
//                   </div> 
//                 </div>
//                 </div>
//                 )}
//                 <div className=""><strong>{productState.title ? "Color: ": "Duration "} </strong> {productState.color || productState.duration}</div>
//                 <div className=""><strong>{productState.title ? "Business Status: ": "Our Location "} </strong> {productState.person || productState.sellerLocation}</div>
//                 <div className="">{productState.title ? (
//                   <div><strong>Fault: </strong> {productState.fault}</div>) : null}</div>   
                
//               </div>
//           </div>
         
//         </div>
//         <div className="col-4 flex flex-col gap-4">
//         <div className='flex gap-2'>
//         <button onClick={addWishlist}  className="btn btn-primary">Add to Wishlist</button>
//         <button onClick={addWishlist}  className="btn btn-primary">Contact Seller</button>
//         <button onClick={addWishlist}  className="btn btn-primary">Safety tips</button>
//         </div>

//           <div className="text-center text-bold text-[#FFD700] text-2xl m-2 p-2">
//            <div> More products/services from this seller</div>
//         <div  className='w-[100%]'>
//         <Sellerproducts className=''/>
//       </div>
//           </div>
//         </div>
//         <div className=" w-[100%] text-center text-bold text-[#FFD700] text-2xl  p-2">
//            <div> More /services like this</div>
//         <div  className='m-2 border-2'>
//        <Otherproducts className='mb-4'/>

//       </div>
//           </div>
//       </div>
//       <div className="hidden max-lg:block">
//             <Mobiletrendingproductpage/>
//          </div>
//       <div className='container'>
//         <div className='w-[100%] my-4 text-2xl text-center max-lg:m-0 max-lg:text-xl  trending-products'>
//         <h2 className='my-2'>Other products you might like</h2>
//         <Productcard/>
//       </div>     
//       </div>
//     </div>
//   );
// };






//  {/* <div className="flex flex-col gap-6 m-2 justify-center w-[100%] ">
//             <div className="flex gap-3 ">
//               <div className="flex flex-col gap-3 justify-center ">
//                 <div className="flex gap-4 justify-center items-center mb-2">
//                   <div className="bg-[#f5f5f5] rounded-full shadow-lg">
//                     {productState.sellerImage && productState.sellerImage.length > 0 && (
//   <img src={productState.sellerImage} width={100} alt="seller_image" />
// )}

//                   </div>

//                   <div>
//                     <div className="text-bold text-lg">{productState.seller}</div>
//                     <div className="text-sm text-gray-600">{productState.sellerLocation}</div>
//                   </div>
//                 </div>
//                 <div className="flex flex-col gap-2 justify-center">
//                   <div>
//                     <h1 className="text-lg text-orange-700 underline text-center rounded-sm border inline-block">
//                       Seller Phone Number
//                     </h1>
//                     <p className="text-[#5C1818] text-bold m-1 p-1">
//                       {productState.mobile}
//                       <br />
//                       {productState.mobile2}
//                     </p>
//                   </div>
//                   <div className="text-center">
//                     <button
//                       className="bg-orange-700 p-2 inline-block w-full m-2"
//                       onClick={openModals}
//                     >
//                       <span className="text-white">Send a Message</span>
//                     </button>
//                     <div>
//                       {modals && <Trendingmessagemodals closeModals={closeModals} openSuccessMessage={openSuccessMessage} />}
//                       {successMessage && (
//                         <div className="container max-lg:w-[300px]">
//                           <div className="bg-black rounded-lg flex flex-col justify-center items-center max-lg:p-2 max-lg:m-2 ">
//                             <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] max-lg:p-4">
//                               <button className="bg-white ml-auto" onClick={closeSuccessMessage}>
//                               <MdCancel className="ml-auto w-[30px] h-[30px] bg-black text-white" />
//                               </button>
//                               <p className="text-white font-black text-center text-xl mb-2">{successMessage}</p>
//                               <img src={images.picture.sent} width={20} alt="success_image" />
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                   <div className="text-center">
//                     <button
//                       className="bg-orange-700 p-2 inline-block m-2 w-full"
//                       onClick={openCallbackModals}
//                     >
//                       <span className="text-white">Request for a Call</span>
//                     </button>
//                     <div>
//                       {callbackModals && (
//                         <Callbackmodals
//                           closeCallbackModals={closeCallbackModals}
//                           openCallbackSuccessMessage={openCallbackSuccessMessage}
//                         />
//                       )}
//                       {callbackSuccessMessage && (
//                         <div className="container max-lg:w-[300px]">
//                           <div className="bg-black rounded-lg flex flex-col justify-center items-center  max-lg:p-2 max-lg:m-2 ">
//                             <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] p-8 max-lg:p-4">
//                               <button className="bg-white ml-auto" onClick={closeCallbackSuccessMessage}>
//                                 <MdCancel className="ml-auto w-[30px] h-[30px]  bg-black text-white" />
//                               </button>
//                               <p className="text-white font-black text-center text-xl mb-2">
//                                 {callbackSuccessMessage}
//                               </p>
//                               <img src={images.picture.sent} width={20} alt="success_image" />
//                             </div>
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//                 <div>
//                   <h1 className="text-lg text-orange-700 underline text-bold text-center m-2 p-2">
//                     Safety Tips
//                   </h1>
//                   <ul className="flex flex-col gap-2">
//                     <li className="p-2">Never pay in advance, even for delivery</li>
//                     <li className="p-2">Always meet with the seller at a safe public place</li>
//                     <li className="p-2">Never hurry. Take your time when buying</li>
//                     <li className="p-2">Inspect the item thoroughly and ensure it's exactly what you want</li>
//                     <li className="p-2">Pay only when you're satisfied</li>
//                     <li className="p-2">Keep in touch with the seller</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div> */}







































          import React, { useState, useEffect } from 'react';
import {  useSelector } from 'react-redux';
import { NavLink, Link, useNavigate, useParams } from 'react-router-dom';
import images from '../Constants/images';
import axios from 'axios';
import { Callbackmodals, Messagemodals, Trendingmessagemodals } from '../Components/Productmodals';
import { ContactSeller, Messagesent, Messagenotsent } from '../Modals/Pages/Message.js';
import { Safetytips } from '../Modals/General/Safetytips.js';
import { Addedtowishlist, Notaddedtowishlist } from '../Modals/Pages/Products.js'; 
import { Callbacksent, Callbacknotsent } from '../Modals/Pages/Callback.js';
import { Buttonloader } from '../Modals/Loaders.js';
import { Mobileproductpage, Mobiletrendingproductpage } from '../Components/Mobileproductpage';
import {Helmet} from 'react-helmet';
import { Trendingproductscards, Productcard } from '../Components/Productcards';
import { TbCurrencyNaira } from 'react-icons/tb';
import { MdCancel } from 'react-icons/md';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import{ Sellerproducts, Otherproducts } from '../Components/Trendingproducts.js';



export const Trendingproductpage = () => {
  const {id, title} = useParams();
  const navigate = useNavigate();
  const [buttonloading, setButtonloading] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [wishlistfailed, setWishlistfailed] = useState(false);
  const [message, setMessage] = useState(false);
  const [callback, setCallback] = useState(false);
  const [safety, setSafety] = useState(false);
  const [seller, setSeller] = useState(false);
  const [messagesent, setMessagesent] = useState(false);
  const [messagenotsent, setMessagenotsent] = useState(false);
  const [callbacksent, setCallbacksent] = useState(false);
  const [callbacknotsent, setCallbacknotsent] = useState(false);
  const modals = {
    position: 'fixed',
    top: '10%',
    right: '10%',
    zIndex: '4000',
    width: '40%'
  }
  const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${id}`;

  const openButtonloading = () => {
    setButtonloading(true);
  };
  const closeButtonloading = () => {
    setButtonloading(false);
  };
  const openWishlist = () => {
    setWishlist(true);
  };
  const closeWishlist = () => {
    setWishlist(false);
  };
  const openWishlistfailed = () => {
    setWishlistfailed(true);
  };
  const closeWishlistfailed = () => {
    setWishlistfailed(false);
  };
  const openMessage = () => {
    setMessage(true);
    setCallback(false);
    setSeller(false);
  };
  const closeMessage = () => {
    setMessage(false);
  };
  const openCallback = () => {
    setCallback(true);
    setMessage(false);
    setSeller(false);
  };
  const closeCallback = () => {
    setCallback(false);
  };
  const openSafety = () => {
    setSafety(true);
    setSeller(false)
  };
  const closeSafety = () => {
    setSafety(false);
  };
  const openSeller = () => {
    setSeller(true);
    setSafety(false)
  };
  const closeSeller = () => {
    setSeller(false);
  };
  const openMessagesent = () => {
    setMessagesent(true);
  };
  const closeMessagesent = () => {
    setMessagesent(false);
  };
  const openMessagenotsent = () => {
    setMessagenotsent(true);
  };
  const closeMessagenotsent = () => {
    setMessagenotsent(false);
  };
  const openCallbacksent = () => {
    setCallbacksent(true);
  };
  const closeCallbacksent = () => {
    setCallbacksent(false);
  };
  const openCallbacknotsent = () => {
    setCallbacknotsent(true);
  };
  const closeCallbacknotsent = () => {
    setCallbacknotsent(false);
  };



  useEffect(() => {
    const Reload = async()=> {
      const response = await axios.get(GET_PRODUCT_API_KEY);
      console.log(response.data);
         await localStorage.setItem('fullproduct', JSON.stringify(response.data));
        await localStorage.setItem('sellerproduct', JSON.stringify(response.data));   
       navigate(`/trendingproductpage/${id}/${title}`)
    }
    Reload()
  },[]);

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
  

  const productState = JSON.parse(localStorage.getItem('fullproduct'));
  console.log(productState)
  
  const addWishlist = async () => {
    const accessedToken = JSON.parse(localStorage.getItem('userData'));
    openButtonloading();
    if (!accessedToken) {
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('productId', productState._id);

        const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
        closeButtonloading()
        openWishlist();
        setTimeout(() => {
        closeWishlist();
      }, 4000);
        console.log(response.data);
      } catch (error){
        if(error.response){
          if (error.response.status === 403) {
            navigate('/signin')
            }else {
          openWishlistfailed();
          setTimeout(() => {
        closeWishlistfailed();
      }, 4000);
        console.error('Error creating your product:', error);
      // Handle error as needed
            }
       }
      }
          }
        };

  
  
  
  const initialSelectedImage = productState ? productState.images[0] : null;
  console.log(productState.images[0])
  const [selectedImage, setSelectedImage] = useState(initialSelectedImage);
  
  if (!productState) {
    return (
      <div>
        <h2 className="text-center">Product not found</h2>
      </div>
    );
  }
  

  return (
    <div className=" w-[100%] pt-[6rem] px-4 bg-[#0C0908]">
      <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/home" />
  <meta property="og:title" content="Products: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content={productState.images[0]} />
  {/* Add other Open Graph meta tags like og:site_name */}
    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>
      <div className="row max-lg:hidden">
      

        <div className="col-3 flex flex-col gap-2 ">
        <div className="">
            <img src={selectedImage} alt="big_image" width={500} />
            </div>
            <div className=" w-[100%] flex gap-2 ">
          {Object.values(productState.images).map((image, index) => (
            <div  className=""
            key={index}
            style={{
              border: selectedImage === image ? '1px solid #FFD700' : 'transparent',
            }}
          >
            <img
              src={image}
              width={70} 
              alt="main_image"
              className=""
              onClick={() => setSelectedImage(image)}
            />
          </div>
          ))}
        </div> 
        </div>

        <div className="col-5 text-white">
            <div className="my-2">
              <h1 className=" text-2xl p-2">
                <strong>{productState.title || productState.name}</strong>
              </h1>
              <div className="my-2 flex flex-col gap-3 p-2 w-[80%]">
              <div className=""><strong>Description: </strong> {productState.description}</div>
                <div className=""><strong>{productState.title ? "Details: ": "Terms "} </strong> {productState.details || productState.terms}</div>
                <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
                <div className=""><strong>{productState.title ? "Condition: ": "Area Coverage "} </strong> {productState.Condition || productState.coverage}</div>
                <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
                {productState.title ? (
                  <div className='flex justify-between'>
                <div className=""><strong>Discount Price: </strong> <div className='flex flex-col gap-1'>{productState.promoPrice} <div className='text-[6px] text-gray-400'>{productState.promoQuantity}</div></div></div>
                  <div className='flex gap-2'><strong>Price: </strong><div className="text-2xl flex gap-1 text-[#FFD700]">
                    <TbCurrencyNaira className="naira" />
                    <h3 className="card-price-text text-2xl">{productState.price}</h3>
                </div>
                </div>
                </div>
                ) : (
                  <div className='my-2'>
                  <strong className='my-2'>Our Catalog:</strong> 
                  <div className='flex justify-between'>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service1}</strong> <p className='text-[6px]'>{productState.price1}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service2}</strong> <p className='text-[6px]'>{productState.price2}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service3}</strong> <p className='text-[6px]'>{productState.price3}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service4}</strong> <p className='text-[6px]'>{productState.price4}</p>
                  </div> 
                </div>
                </div>
                )}
                <div className=""><strong>{productState.title ? "Color: ": "Duration "} </strong> {productState.color || productState.duration}</div>
                <div className=""><strong>{productState.title ? "Business Status: ": "Our Location "} </strong> {productState.person || productState.sellerLocation}</div>
                <div className="">{productState.title ? (
                  <div><strong>Fault: </strong> {productState.fault}</div>) : null}</div>   
                
              </div>
          </div>
         
        </div>
        <div className="col-4 flex flex-col gap-4">
        <div className='flex gap-2'>
        <button onClick={addWishlist}  className="btn btn-primary">{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}</button>
        <button onClick={openSeller}  className="btn btn-primary">Contact Seller</button>
        <button onClick={openSafety}  className="btn btn-primary">Safety tips</button>
        </div>

          <div className="text-center text-bold text-[#FFD700] text-2xl m-2 p-2">
           <div> More products/services from this seller</div>
        <div  className='w-[100%]'>
        <Sellerproducts className=''/>
      </div>
          </div>
        </div>
        <div className=" w-[100%] text-center text-bold text-[#FFD700] text-2xl  p-2">
           <div> More /services like this</div>
        <div  className='m-2 border-2'>
       <Otherproducts className='mb-4'/>

      </div>
          </div>
      </div>
      <div className="hidden max-lg:block">
            <Mobiletrendingproductpage/>
         </div>
      <div className='container'>
        <div className='w-[100%] my-4 text-2xl text-center max-lg:m-0 max-lg:text-xl  trending-products'>
        <h2 className='my-2'>Other products you might like</h2>
        <Trendingproductscards/>
      </div>     
      </div>
      {wishlist && <div style={modals}><Addedtowishlist closeWishlist={closeWishlist}/></div>}
  {wishlistfailed && <div style={modals}><Notaddedtowishlist closeWishlistfailed={closeWishlistfailed}/></div>}
  {message && <div style={modals}><Trendingmessagemodals 
  closeMessage={closeMessage} openMessagenotsent={openMessagenotsent} openMessagesent={openMessagesent}
  closeMessagesent={closeMessagesent} closeMessagenotsent={closeMessagenotsent} closeSeller={closeSeller}
/></div>}
  {callback && <div style={modals}><Callbackmodals 
  closeCallback={closeCallback} openCallbacknotsent={openCallbacknotsent} closeCallbacksent={closeCallbacksent}
  openCallbacksent={openCallbacksent} closeCallbacknotsent={closeCallbacknotsent} closeSeller={closeSeller}
  /></div>}
  {safety && <div style={modals}><Safetytips closeSafety={closeSafety}/></div>}
  {seller && <div style={modals}>
  <ContactSeller closeSeller={closeSeller} openMessage={openMessage} 
  openCallback={openCallback}   
  />
  </div>}
  {messagesent && <div style={modals}><Messagesent closeMessagesent={closeMessagesent}/></div>}
  {messagenotsent && <div style={modals}><Messagenotsent closeMessagenotsent={closeMessagenotsent}/></div>}
  {callbacksent && <div style={modals}><Callbacksent closeCallbacksent={closeCallbacksent}/></div>}
  {callbacknotsent && <div style={modals}><Callbacknotsent closeCallbacknotsent={closeCallbacknotsent}/></div>}
    </div>
  );
};


export const Productpage = () => {
  const {id, title} = useParams()
  const navigate= useNavigate();
  const [buttonloading, setButtonloading] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const [wishlistfailed, setWishlistfailed] = useState(false);
  const [message, setMessage] = useState(false);
  const [callback, setCallback] = useState(false);
  const [safety, setSafety] = useState(false);
  const [seller, setSeller] = useState(false);
  const [messagesent, setMessagesent] = useState(false);
  const [messagenotsent, setMessagenotsent] = useState(false);
  const [callbacksent, setCallbacksent] = useState(false);
  const [callbacknotsent, setCallbacknotsent] = useState(false);
  const [productState, setProductState] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  
  

  
  const modals = {
    position: 'fixed',
    top: '10%',
    right: '10%',
    zIndex: '4000',
    width: '40%'
  }
  const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${id}`;

  const openButtonloading = () => {
    setButtonloading(true);
  };
  const closeButtonloading = () => {
    setButtonloading(false);
  };
  const openWishlist = () => {
    setWishlist(true);
  };
  const closeWishlist = () => {
    setWishlist(false);
  };
  const openWishlistfailed = () => {
    setWishlistfailed(true);
  };
  const closeWishlistfailed = () => {
    setWishlistfailed(false);
  };
  const openMessage = () => {
    setMessage(true);
    setCallback(false);
    setSeller(false);
  };
  const closeMessage = () => {
    setMessage(false);
  };
  const openCallback = () => {
    setCallback(true);
  };
  const closeCallback = () => {
    setCallback(false);
  };
  const openSafety = () => {
    setSafety(true);
    setSeller(false)
  };
  const closeSafety = () => {
    setSafety(false);
  };
  const openSeller = () => {
    setSeller(true);
    setSafety(false)
  };
  const closeSeller = () => {
    setSeller(false);
  };
  const openMessagesent = () => {
    setMessagesent(true);
  };
  const closeMessagesent = () => {
    setMessagesent(false);
  };
  const openMessagenotsent = () => {
    setMessagenotsent(true);
  };
  const closeMessagenotsent = () => {
    setMessagenotsent(false);
  };
  const openCallbacksent = () => {
    setCallbacksent(true);
  };
  const closeCallbacksent = () => {
    setCallbacksent(false);
  };
  const openCallbacknotsent = () => {
    setCallbacknotsent(true);
  };
  const closeCallbacknotsent = () => {
    setCallbacknotsent(false);
  };
  useEffect(() => {
    const Reload = async () => {
      try {
        const response = await axios.get(GET_PRODUCT_API_KEY);
        const productData = response.data;
        setProductState(productData);
        setSelectedImage(productData.images ? productData.images[0] : null);
        localStorage.setItem('mainproduct', JSON.stringify(productData));
        localStorage.setItem('sellerproduct', JSON.stringify(productData));
        navigate(`/productpage/${id}/${title}`);
      } catch (error) {
        console.error('Error fetching product data:', error);
      }
    };
    Reload();
  }, [id, title, navigate]);

  

  const accessedToken = JSON.parse(localStorage.getItem('userData'));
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

  const addWishlist = async () => {
    openButtonloading();
    if (!accessedToken) {
      setTimeout(() => navigate('/signin'), 3000);
    } else {
      try {
        const formData = new FormData();
        formData.append('productId', productState._id);
        const response = await axiosInstance.put(WISHLIST_API_KEY, formData);
        closeButtonloading();
        openWishlist();
        setTimeout(() => {
        closeWishlist();
      }, 4000);
        console.log(response.data);
      } catch (error) {
        if (error.response && error.response.status === 403) {
          navigate('/signin');
        } else {
          openWishlistfailed();
          setTimeout(() => {
        closeWishlistfailed();
      }, 4000);
        console.error('Error creating your product:', error);
      // Handle error as needed
            }
        }
      }
  };

  if (!productState) {
    return (
      <div>
        <h2 className="text-center">Product not found</h2>
      </div>
    );
  }

  return (
    <div className=" w-[100%] pt-[6rem] px-4 bg-[#0C0908]">
      <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net/home" />
  <meta property="og:title" content="Products: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content={productState.images[0]} />
  {/* Add other Open Graph meta tags like og:site_name */}
    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net/" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>
      <div className="row max-lg:hidden">
      

        <div className="col-3 flex flex-col gap-2 ">
        <div className="">
            <img src={selectedImage} alt="big_image" width={500} />
            </div>
            <div className=" w-[100%] flex gap-2 ">
          {Object.values(productState.images).map((image, index) => (
            <div  className=""
            key={index}
            style={{
              border: selectedImage === image ? '1px solid #FFD700' : 'transparent',
            }}
          >
            <img
              src={image}
              width={70} 
              alt="main_image"
              className=""
              onClick={() => setSelectedImage(image)}
            />
          </div>
          ))}
        </div> 
        </div>

        <div className="col-5 text-white">
            <div className="my-2">
              <h1 className=" text-2xl p-2">
                <strong>{productState.title || productState.name}</strong>
              </h1>
              <div className="my-2 flex flex-col gap-3 p-2 w-[80%]">
              <div className=""><strong>Description: </strong> {productState.description}</div>
                <div className=""><strong>{productState.title ? "Details: ": "Terms "} </strong> {productState.details || productState.terms}</div>
                <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
                <div className=""><strong>{productState.title ? "Condition: ": "Area Coverage "} </strong> {productState.Condition || productState.coverage}</div>
                <div className=""><strong>{productState.title ? "Brand: ": "Availability "} </strong> {productState.brand || productState.availability}</div>
                {productState.title ? (
                  <div className='flex justify-between'>
                <div className=""><strong>Discount Price: </strong> <div className='flex flex-col gap-1'>{productState.promoPrice} <div className='text-[6px] text-gray-400'>{productState.promoQuantity}</div></div></div>
                  <div className='flex gap-2'><strong>Price: </strong><div className="text-2xl flex gap-1 text-[#FFD700]">
                    <TbCurrencyNaira className="naira" />
                    <h3 className="card-price-text text-2xl">{productState.price}</h3>
                </div>
                </div>
                </div>
                ) : (
                  <div className='my-2'>
                  <strong className='my-2'>Our Catalog:</strong> 
                  <div className='flex justify-between'>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service1}</strong> <p className='text-[6px]'>{productState.price1}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service2}</strong> <p className='text-[6px]'>{productState.price2}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service3}</strong> <p className='text-[6px]'>{productState.price3}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className='text-sm'>{productState.service4}</strong> <p className='text-[6px]'>{productState.price4}</p>
                  </div> 
                </div>
                </div>
                )}
                <div className=""><strong>{productState.title ? "Color: ": "Duration "} </strong> {productState.color || productState.duration}</div>
                <div className=""><strong>{productState.title ? "Business Status: ": "Our Location "} </strong> {productState.person || productState.sellerLocation}</div>
                <div className="">{productState.title ? (
                  <div><strong>Fault: </strong> {productState.fault}</div>) : null}</div>   
                
              </div>
          </div>
         
        </div>
        <div className="col-4 flex flex-col gap-4">
        <div className='flex gap-2'>
        <button onClick={addWishlist}  className="btn btn-primary">{buttonloading ? (<div><Buttonloader/></div>) : ('Add Wishlist')}</button>
        <button onClick={openSeller}  className="btn btn-primary">Contact Seller</button>
        <button onClick={openSafety}  className="btn btn-primary">Safety tips</button>
        </div>

          <div className="text-center text-bold text-[#FFD700] text-2xl m-2 p-2">
           <div> More products/services from this seller</div>
        <div  className='w-[100%]'>
        <Sellerproducts className=''/>
      </div>
          </div>
        </div>
        <div className=" w-[100%] text-center text-bold text-[#FFD700] text-2xl  p-2">
           <div> More /services like this</div>
        <div  className='m-2 border-2'>
       <Otherproducts className='mb-4'/>

      </div>
          </div>
      </div>
      <div className="hidden max-lg:block">
            <Mobiletrendingproductpage/>
         </div>
      <div className='container'>
        <div className='w-[100%] my-4 text-2xl text-center max-lg:m-0 max-lg:text-xl  trending-products'>
        <h2 className='my-2'>Other products you might like</h2>
        <Productcard/>
      </div>     
      </div>
      {wishlist && <div style={modals}><Addedtowishlist closeWishlist={closeWishlist}/></div>}
  {wishlistfailed && <div style={modals}><Notaddedtowishlist closeWishlistfailed={closeWishlistfailed}/></div>}
  {message && <div style={modals}><Messagemodals 
  closeMessage={closeMessage} openMessagenotsent={openMessagenotsent} openMessagesent={openMessagesent}
  closeMessagesent={closeMessagesent} closeMessagenotsent={closeMessagenotsent} closeSeller={closeSeller}
/></div>}
  {callback && <div style={modals}><Callbackmodals 
  closeCallback={closeCallback} openCallbacknotsent={openCallbacknotsent} closeCallbacksent={closeCallbacksent}
  openCallbacksent={openCallbacksent} closeCallbacknotsent={closeCallbacknotsent} closeSeller={closeSeller}
  /></div>}
  {safety && <div style={modals}><Safetytips closeSafety={closeSafety}/></div>}
  {seller && <div style={modals}>
  <ContactSeller closeSeller={closeSeller} openMessage={openMessage} 
  openCallback={openCallback}   
  />
  </div>}
  {messagesent && <div style={modals}><Messagesent closeMessagesent={closeMessagesent}/></div>}
  {messagenotsent && <div style={modals}><Messagenotsent closeMessagenotsent={closeMessagenotsent}/></div>}
  {callbacksent && <div style={modals}><Callbacksent closeCallbacksent={closeCallbacksent}/></div>}
  {callbacknotsent && <div style={modals}><Callbacknotsent closeCallbacknotsent={closeCallbacknotsent}/></div>}
    </div>
  );
};






 {/* <div className="flex flex-col gap-6 m-2 justify-center w-[100%] ">
            <div className="flex gap-3 ">
              <div className="flex flex-col gap-3 justify-center ">
                <div className="flex gap-4 justify-center items-center mb-2">
                  <div className="bg-[#f5f5f5] rounded-full shadow-lg">
                    {productState.sellerImage && productState.sellerImage.length > 0 && (
  <img src={productState.sellerImage} width={100} alt="seller_image" />
)}

                  </div>

                  <div>
                    <div className="text-bold text-lg">{productState.seller}</div>
                    <div className="text-sm text-gray-600">{productState.sellerLocation}</div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 justify-center">
                  <div>
                    <h1 className="text-lg text-orange-700 underline text-center rounded-sm border inline-block">
                      Seller Phone Number
                    </h1>
                    <p className="text-[#5C1818] text-bold m-1 p-1">
                      {productState.mobile}
                      <br />
                      {productState.mobile2}
                    </p>
                  </div>
                  <div className="text-center">
                    <button
                      className="bg-orange-700 p-2 inline-block w-full m-2"
                      onClick={openModals}
                    >
                      <span className="text-white">Send a Message</span>
                    </button>
                    <div>
                      {modals && <Trendingmessagemodals closeModals={closeModals} openSuccessMessage={openSuccessMessage} />}
                      {successMessage && (
                        <div className="container max-lg:w-[300px]">
                          <div className="bg-black rounded-lg flex flex-col justify-center items-center max-lg:p-2 max-lg:m-2 ">
                            <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] max-lg:p-4">
                              <button className="bg-white ml-auto" onClick={closeSuccessMessage}>
                              <MdCancel className="ml-auto w-[30px] h-[30px] bg-black text-white" />
                              </button>
                              <p className="text-white font-black text-center text-xl mb-2">{successMessage}</p>
                              <img src={images.picture.sent} width={20} alt="success_image" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-center">
                    <button
                      className="bg-orange-700 p-2 inline-block m-2 w-full"
                      onClick={openCallbackModals}
                    >
                      <span className="text-white">Request for a Call</span>
                    </button>
                    <div>
                      {callbackModals && (
                        <Callbackmodals
                          closeCallbackModals={closeCallbackModals}
                          openCallbackSuccessMessage={openCallbackSuccessMessage}
                        />
                      )}
                      {callbackSuccessMessage && (
                        <div className="container max-lg:w-[300px]">
                          <div className="bg-black rounded-lg flex flex-col justify-center items-center  max-lg:p-2 max-lg:m-2 ">
                            <div className="flex flex-col justify-center w-full  items-center rounded-lg border-2 border-[#B59410] p-8 max-lg:p-4">
                              <button className="bg-white ml-auto" onClick={closeCallbackSuccessMessage}>
                                <MdCancel className="ml-auto w-[30px] h-[30px]  bg-black text-white" />
                              </button>
                              <p className="text-white font-black text-center text-xl mb-2">
                                {callbackSuccessMessage}
                              </p>
                              <img src={images.picture.sent} width={20} alt="success_image" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div>
                  <h1 className="text-lg text-orange-700 underline text-bold text-center m-2 p-2">
                    Safety Tips
                  </h1>
                  <ul className="flex flex-col gap-2">
                    <li className="p-2">Never pay in advance, even for delivery</li>
                    <li className="p-2">Always meet with the seller at a safe public place</li>
                    <li className="p-2">Never hurry. Take your time when buying</li>
                    <li className="p-2">Inspect the item thoroughly and ensure it's exactly what you want</li>
                    <li className="p-2">Pay only when you're satisfied</li>
                    <li className="p-2">Keep in touch with the seller</li>
                  </ul>
                </div>
              </div>
            </div>
          </div> */}