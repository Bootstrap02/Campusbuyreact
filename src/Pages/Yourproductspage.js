import React, { useState, useEffect } from 'react';
import {  useDispatch, useSelector } from 'react-redux';
import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { TbCurrencyNaira } from 'react-icons/tb';
import { MdCancel } from 'react-icons/md';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
// import { Mediumadlink1, Mediumadlink2, Mediumadlink3 } from '../Modals/Adslinks.js';



export const Yourproductspage = () => {
    const [modals, setModals] = useState(false);
    const navigate= useNavigate();
    const dispatch= useDispatch();

    // const [activeAdslinkmedium, setActiveAdslinkmedium] = useState(null);

    // const closeAdslinkmedium = () => {
    //     setActiveAdslinkmedium(false);
    // };
    
    // const adslinkmediumArray = ['Studyabroad', 'Auctionedgoods', 'Boostsales'];
    // const getRandomAdlinkmedium = () => adslinkmediumArray[Math.floor(Math.random() * adslinkmediumArray.length)];const selectAdslinkmedium = Math.floor(Math.random() * 3); 
    // useEffect(() => {
    //     const displayRandomAdlinkmedium = () => {
    //       const randomAdlinkmedium = getRandomAdlinkmedium();
    //       setActiveAdslinkmedium(randomAdlinkmedium);
    //     };
    
    //     // Display a random tip 30 seconds after the page mounts
    //     const displayAdlinkmediumTimeout = setTimeout(() => {
    //       displayRandomAdlinkmedium();
    //     }, 30000);
    
    //     // Change the tip every 90 seconds
    //     const changeAdlinkmediumInterval = setInterval(() => {
    //       displayRandomAdlinkmedium();
    //     }, 90000);
    
    //     // Clear the interval when the component unmounts
    //     return () => {
    //       clearTimeout(displayAdlinkmediumTimeout);
    //       clearInterval(changeAdlinkmediumInterval);
    //     };
    //   }, []); // Empty dependency array ensures that this effect runs only once on mount
    
    // let adlinkmediumComponent = null;
    
    //   if (activeAdslinkmedium === 'Studyabroad') {
    //     adlinkmediumComponent = <Mediumadlink1 closeAdslink={closeAdslinkmedium} />;
    //   } else if (activeAdslinkmedium === 'Auctionedgoods') {
    //     adlinkmediumComponent = <Mediumadlink2 closeAdslink={closeAdslinkmedium} />;
    //   } else if (activeAdslinkmedium === 'Boostsales') {
    //     adlinkmediumComponent = <Mediumadlink3 closeAdslink={closeAdslinkmedium} />;
    //   }
      
    
    const productState = JSON.parse(localStorage.getItem('editproduct'));
    console.log(productState)
    const initialSelectedImage = productState ? productState.images[0] : null;
    console.log(productState.images[0])
    const [selectedImage, setSelectedImage] = useState(initialSelectedImage);

    const openModals = () => {
      
        if (productState) {
            dispatch({ type: 'EDIT_GENERAL_DETAILS', productDetails: productState });
        }
        navigate(`/editproductpage/${productState._id}/${productState.title}`)
      };
    
      const closeModals = () => {
        setModals(false);
      };
    
    if (!productState) {
      return (
        <div>
          <h2 className="text-center">Product not found</h2>
        </div>
      );
    }
    
  
    return (
      <div className="container my-6">
        <div className="row max-lg:hidden">
        {/* <div style={{zIndex:"7000"}} className='w-[70%] all-round-adslinksmedium max-lg:hidden rounded-lg'>
  {adlinkmediumComponent}
</div> */}
  
          <div className="col-1 border border-gray-700 flex flex-col gap-3 ">
            {Object.values(productState.images).map((image, index) => (
              <div
              key={index}
              style={{
                borderBottom: '1px solid #A3B1C1',
                border: selectedImage === image ? '1px solid #FFD700' : 'transparent',
              }}
            >
              <img
                src={image}
                alt="main_image"
                className="mb-2"
                onClick={() => setSelectedImage(image)}
              />
            </div>
            ))}
          </div>
  
          <div className="col-8">
            <div className="row flex justify-between">
              <div className="col-6">
              <img src={selectedImage} alt="big_image" />
              </div>
              <div className="col-6">
                <h1 className="text-center text-2xl text-black text-bold shadow-md p-3 m-2">
                  {productState.title}
                </h1>
                <div className="m-2 flex flex-col gap-3 p-2">
                  <div className="m-1"><strong>Condition: </strong>{productState.condition}</div>
                  <div className="m-1"><strong>Brand: </strong>{productState.brand}</div>
                  <div className="m-1"><strong>Location: </strong>{productState.location}</div>
                  <div className="m-1"><strong>Remaining Stock: </strong>{productState.stock}</div>
                  <div className='flex justify-between'><div className="product-price d-flex gap-2 m-1 align-items-center">
                    <strong>Price: </strong>
                    <div className="text-2xl flex gap-2 text-[#5C1818]">
                      <TbCurrencyNaira className="naira" />
                      <h3 className="card-price-text text-2xl">{productState.price}</h3>
                    </div>
                  </div>
                  </div>
                </div>
                <div className='flex justify-between'>
                  <div className="m-1"><strong>Color: </strong>{productState.color}</div>
                  <div className="m-1"><strong>Owner Status: </strong>{productState.person}</div>
                  <div className="m-1"><strong>Fault: </strong>{productState.fault}</div>
  
                  </div>
                  <div className="m-1"><strong>Sold: </strong>{productState.amountSold}</div>
              </div>
                  <div className="m-1"><strong>Description:</strong> {productState.description}</div>
                  <div className="m-1"><strong>Details:</strong> {productState.details}</div>
            </div>
           
          </div>
          <div className="col-3 flex flex-col gap-4 border border-red-800">
            <div className="text-center text-bold text-[#5C1818] text-2xl m-2 p-2">
              Seller Information
            </div>
            <div className="flex flex-col gap-6 m-2 justify-center w-[100%] ">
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
                        {productState.phone_number_1}
                        <br />
                        {productState.phone_number_2}
                      </p>
                    </div>
                    <div className='container flex justify-center'>
                    <button  onClick={openModals} className="btn btn-warning">Edit Product</button>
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
            </div>
          </div>
        </div>
        <div className="hidden max-lg:block text-[8px]">
        {/* <div style={{zIndex:"7000"}} className='w-[100%] hidden max-lg:block mobile-all-round-adslinksmedium  rounded-lg'>
  {adlinkmediumComponent}
</div> */}
        <div className='flex gap 2 justify-center items-start'>
<div className="w-[45%] flex flex-col gap-2 ">
        <div className="">
            <img src={selectedImage} alt="big_image" width={160} />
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
              width={25} 
              alt="main_image"
              className=""
              onClick={() => setSelectedImage(image)}
            />
          </div>
          ))}
        </div> 
        </div>

        <div className="w-[45%] text-white">
            <div className="my-2">
              <h1 className=" text-sm p-2">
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
                <div className=""><strong>Discount Price: </strong> <div className='flex flex-col gap-1'>{productState.promoPrice} <div className='text-[3px] text-gray-400'>{productState.promoQuantity}</div></div></div>
                  <div className='flex gap-2'><strong>Price: </strong><div className="text-sm flex gap-1 text-[#FFD700]">
                    <TbCurrencyNaira className="naira" />
                    <h3 className="card-price-text text-sm">{productState.price}</h3>
                </div>
                </div>
                </div>
                ) : (
                  <div className='my-2'>
                  <strong className='my-2'>Our Catalog:</strong> 
                  <div className='flex justify-between'>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className=''>{productState.service1}</strong> <p className='text-[3px]'>{productState.price1}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className=''>{productState.service2}</strong> <p className='text-[3px]'>{productState.price2}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className=''>{productState.service3}</strong> <p className='text-[3px]'>{productState.price3}</p>
                  </div>
                <div className="flex flex-col gap-2 w-20%">
                  <strong className=''>{productState.service4}</strong> <p className='text-[3px]'>{productState.price4}</p>
                  </div> 
                </div>
                </div>
                )}
                <div className=""><strong>{productState.title ? "Color: ": "Duration "} </strong> {productState.color || productState.duration}</div>
                <div className=""><strong>{productState.title ? "Business Status: ": "Our Location "} </strong> {productState.person || productState.sellerLocation}</div>
                <div className="">{productState.title ? (
                  <div><strong>Fault: </strong> {productState.fault}</div>) : null}</div>   
                  <div className='container flex justify-center'>
                    <button  onClick={openModals} className="btn btn-warning">Edit Product</button>
                    </div>
              </div>
          </div>
         
        </div>
        </div>    
         </div>
        
      </div>
    );
  };
  