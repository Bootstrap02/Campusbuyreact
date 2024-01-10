import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MdCancel } from "react-icons/md";
import { Producttexts, Productdropdowns, Sellerdetails, Checkout } from './Sellsomething/Productsdetails';

export const Postproduct = ({ closeModals, openSuccessMessage }) => {
    
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log("Product posted successfully!");
      closeModals();
      openSuccessMessage();
    } catch (error) {
      console.error("Callback sending failed:", error);
      // Handle error (show an error message to the user, etc.)
    }
  };

const dispatch =useDispatch();
const toggleProductForm = (productToggle)=> dispatch({ type:'TOGGLE_PRODUCT_FORM', productToggle : productToggle })

useEffect(()=> {
toggleProductForm('Producttexts')
}, [])

  const activeComponent = useSelector(state => state.productToggle.productToggle);

  const renderComponent = () => {
    switch (activeComponent) {
      case 'Producttexts':
        return <Producttexts />;
      case 'Productdropdowns':
        return <Productdropdowns />;
      case 'Checkout':
        return <Checkout />;
      default:
        return null;
    }
  };
console.log(activeComponent);

  return (
    <div className="w-[100%] sell-product-modal flex flex-col justify-center">
        <div className='w-[100%] max-lg:hidden'>
        <div className="p-3 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
          <h3>Input product details</h3>
          <h1 className='text-4xl text-bold text-green-700'>Your Product</h1>
          <MdCancel onClick={closeModals} className=" w-[30px] h-[30px] sell-product-cancel-button" />
        </div>

        <div className='w-[100%] bg-white border-2  border-[#FFD700]'>{renderComponent()}</div>
        </div>
          
        


        



        <div className='hidden max-lg:block'>
        <div className="p-1 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
          <h3 className='text-[10px]'>Input product details</h3>
          <h1 className='text-2xl text-bold text-green-700'>Your Product</h1>
          <MdCancel onClick={closeModals} className=" w-[20px] h-[20px] sell-product-cancel-button" />
        </div>

        <div className='w-[100%] bg-white border-2  border-[#FFD700]'>{renderComponent()}</div>

        </div>
    </div>
  );
};
