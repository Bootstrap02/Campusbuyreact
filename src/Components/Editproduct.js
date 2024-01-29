import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MdCancel } from 'react-icons/md';
import { Editproductdropdowns, Editcheckout, Editviewproduct } from './Sellsomething/Editproductdetails';

export const Editproduct = ({closeModals}) => {
  const [entryExit, setEntryExit] = useState('');

  const dispatch = useDispatch();
  const toggleEditProductForm = (editProductToggle) =>
    dispatch({ type: 'TOGGLE_EDIT_PRODUCT_FORM', editProductToggle: editProductToggle });

    
  useEffect(() => {
    toggleEditProductForm('Editproductdropdowns');
    setEntryExit('entry');
  }, []);

  const activeComponent = useSelector((state) => state.editProductToggle.editProductToggle);

  const renderComponent = () => {
    switch (activeComponent) {
      case 'Editproductdropdowns':
        return <Editproductdropdowns />;
      case 'Editcheckout':
        return <Editcheckout />;
      default:
        return null;
    }
  };

  if (activeComponent === 'exit') {
    return <Editviewproduct  />;
  } else {
    return (
      <div className="container sell-product-modal flex flex-col justify-center">
        <div>
          <div className='w-[100%] max-lg:hidden'>
            <div className="p-3 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
              <h3>Input product details</h3>
              <h1 className='text-4xl text-bold text-green-700'>Edit Your Product</h1>
              <MdCancel onClick={closeModals} className=" w-[30px] h-[30px] sell-product-cancel-button" />
            </div>

            <div className='w-[100%] bg-white border-2  border-[#FFD700]'>{renderComponent()}</div>
          </div>

          <div className='hidden max-lg:block'>
            <div className="p-1 flex justify-between  w-[100%] items-center text-white my-3 shadow-lg shadow-gray-700 ">
              <h3 className='text-[10px]'>Input product details</h3>
              <h1 className='text-2xl text-bold text-green-700'>Edit Your Product</h1>
              <MdCancel onClick={closeModals} className=" w-[20px] h-[20px] sell-product-cancel-button" />
            </div>

            <div className='w-[100%] bg-white border-2  border-[#FFD700]'>{renderComponent()}</div>
          </div>
        </div>
      </div>
    );
  }
};
