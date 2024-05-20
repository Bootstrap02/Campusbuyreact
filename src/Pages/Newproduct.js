import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { TbCurrencyNaira } from 'react-icons/tb';
import { Mobilenewproductpage } from '../Components/Mobileproductpage';

const Newproduct = () => {
  const navigate = useNavigate();
  const {id, title} = useParams()
    const newProduct = JSON.parse(localStorage.getItem('newproduct'));
    console.log(newProduct)
  const initialSelectedImage = newProduct ? newProduct.images[0] : null;
  const [selectedImage, setSelectedImage] = useState(initialSelectedImage);

  const GET_PRODUCT_API_KEY = `https://campusbuy.onrender.com/getproduct/${id}`;

  useEffect(() => {
    const Reload = async()=> {
      const response = await axios.get(GET_PRODUCT_API_KEY);
      console.log(response.data);
        await localStorage.setItem('newproduct', JSON.stringify(response.data));
        navigate(`/newproduct/${id}/${title}`)
    }
    Reload()
  },[]);
  
  if (!newProduct) {
    return (
      <div>
        <h2 className="text-center">Product not found</h2>
      </div>
    );
  }
  

  return (
    <div className="container my-6">
      <div className="row max-lg:hidden">
      

        <div className="col-1 border border-gray-700 flex flex-col gap-3 ">
          {Object.values(newProduct.images).map((image, index) => (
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
                <strong>{newProduct.title}</strong>
              </h1>
              <div className="m-2 flex flex-col gap-3 p-2">
                <div className="m-1"><strong>Condition:</strong> {newProduct.condition}</div>
                <div className="m-1"><strong>Brand:</strong> {newProduct.brand}</div>
                <div className="m-1"><strong>Location:</strong> {newProduct.location}</div>
                <div className="m-1"><strong>Remaining Stock:</strong> {newProduct.stock}</div>
                <div className="product-price d-flex gap-2 m-1 align-items-center">
                <strong>Price:</strong>
                  <div className="text-2xl flex gap-2 text-[#5C1818]">
                    <TbCurrencyNaira className="naira" />
                    <h3 className="card-price-text text-2xl">{newProduct.price}</h3>
                  </div>
                </div>
                <div className="m-1"><strong>Sold:</strong> {newProduct.sold}</div>
                <div className='flex justify-between'>
                <div className="m-1"><strong>Color:</strong> {newProduct.color}</div>
                <div className="m-1"><strong>Owner Status:</strong> {newProduct.person}</div>
                <div className="m-1"><strong>Fault:</strong> {newProduct.fault}</div>

                </div>
              </div>
            </div>
          </div>
    <div className='my-3'>
    <div className="m-1"><strong>Description:</strong> {newProduct.description}</div>
                <div className="m-1"><strong>Other Details:</strong> {newProduct.details}</div>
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
                  {newProduct.sellerImage && newProduct.sellerImage.length > 0 && (
  <img src={newProduct.sellerImage} width={100} alt="seller_image" />
)}
                  </div>

                  <div>
                    <div className="text-bold text-lg"><strong>{newProduct.seller}</strong></div>
                    <div className="text-sm text-gray-600"><strong>{newProduct.sellerLocation}</strong></div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 justify-center">
                  <div>
                    <h1 className="text-lg text-orange-700 underline text-center rounded-sm border inline-block">
                      Seller Phone Number
                    </h1>
                    <p className="text-[#5C1818] text-bold m-1 p-1">
                      <strong>{newProduct.mobile}</strong>
                      <br />
                      <strong>{newProduct.mobile2}</strong>
                    </p>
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
      <div className="hidden max-lg:block my-5">
         <Mobilenewproductpage/>
         </div>
    </div>
  );
};

export default Newproduct;
