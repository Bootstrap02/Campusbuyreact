import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {Searchmobilecategories} from './Mobilecategories.js';
import { TbCurrencyNaira } from 'react-icons/tb';
import {Mobileproductcard} from './Productcards.js';
import { RiArrowUpDownLine } from "react-icons/ri";
import { useSelector } from 'react-redux';




const Mobilesearch = ()=> {

  const university = JSON.parse(localStorage.getItem('universities'));
  const searchKeyword = useSelector(state => state.searchKeyword.searchKeyword);

  const backgroundImageStyle = {
    backgroundImage: `url('https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "8rem",
    color: "white",
  };

    return(
        <div className='w-[100%] mt-[8.5rem] mb-[2.5rem]'>

<div
          className="flex justify-center items-center m-8  max-lg:m-2 max-lg:text-2xl rounded-sm text-4xl font-bold"
          style={backgroundImageStyle}
        >
          <h1>Search for Products</h1>
        </div>

            <div className='bg-[#f5f5f5] shadow-sm my-4'>
          <div className='bg-black text-white text-xl p-2 m-1 text-center'><h2>Check out Products in other Categories</h2></div>
          <div className='container'><Searchmobilecategories/></div>
        </div>
        <div>
          <div className='text-xl text-bold text-center pb-2 mb-2' style={{borderBottom:'solid gray 1px'}}><h1><strong>{searchKeyword} in {university.value}</strong></h1></div>
         <div className='mb-3'>
         <div className='my-2 text-bold text-center text-xl'><strong>Filter</strong></div>
         <div className='flex w-[90%] shadow-lg items-start justify-center gap-2'>
          <div className='col-2'>
          <div className=''>
            <button className='bg-yellow-500 rounded-md p-1 border'>Search</button>   
          </div>
          </div>
          {/* <div className='col-4'>
          
          <div className='bg-green-900 text-white text-2xl rounded-md p-1 m-1text-center gap-2 flex justify-center items-center'><h2>Price </h2> <TbCurrencyNaira className='naira' /></div>
          <div className='flex justify-between   items-center '>
           <div className='border flex flex-col   w-[30%]'>
           <label>Min</label>
          <input type='text' className=' border border-none w-[100%] '/>
           </div>
           -
           <div className='border flex flex-col   w-[30%]'>
           <label>Max</label>
          <input type='text' className=' border border-none w-[100%] '/>
          </div>
        </div>
          </div> */}

          <div class="col-2 dropdown">
  <button className="btn btn-secondary bg-green-900 dropdown-toggle p-1" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
  <div className='flex gap-2 justify-center items-center'><span  className='text-white rounded-sm border p-2 m-1 text-sm'>  Brand</span></div>
  </button>
  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li><Link className="dropdown-item " to="/account">Apple</Link></li>
    <li><Link className="dropdown-item " to="/settings">Samsung</Link></li>
    <li><Link className="dropdown-item " to="#">Infinix</Link></li>
    <li><Link className="dropdown-item " to="#">Techno</Link></li>
    <li><Link className="dropdown-item " to="#">Nokia</Link></li>
    <li><Link className="dropdown-item " to="#">Xiaomi</Link></li>
  </ul>
</div>
          <div class="col-3 dropdown">
  <button className="btn btn-secondary bg-green-900 dropdown-toggle p-1" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
  <div className='flex gap-2 justify-center items-center'><span  className='text-white rounded-sm border p-2 m-1 text-sm'>  Condition</span></div>
  </button>
  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li><Link className="dropdown-item " to="/account">New</Link></li>
    <li><Link className="dropdown-item " to="/settings">Refurbished</Link></li>
    <li><Link className="dropdown-item " to="#">Used</Link></li>
  </ul>
</div>
          </div>
         </div>
         <div className='mb-3'>
         <div className='flex  shadow-lg items-start justify-start gap-4'>
         <div className='my-2 text-bold text-center text-xl'><strong>Sort by:</strong></div>
          

          
          <div class="col-3 dropdown">
  <button className="btn btn-secondary bg-green-900 dropdown-toggle p-1" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
  <div className='flex gap-2 justify-center items-center'><span  className='text-white rounded-sm border p-2 m-1 text-sm'>  Recommended</span> <RiArrowUpDownLine className='mobile-header-react-icons'/></div>
  </button>
  <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li><Link className="dropdown-item " to="/account">Recommended</Link></li>
    <li><Link className="dropdown-item " to="/settings">Lowest to Highest</Link></li>
    <li><Link className="dropdown-item " to="/settings">Highest to Lowest</Link></li>
    <li><Link className="dropdown-item " to="/settings">Oldest to Newest</Link></li>
    <li><Link className="dropdown-item " to="#">Newest to Oldest</Link></li>
  </ul>
</div>
          </div>
         </div>
        </div>
        <section className=' product-listings  flex-col justify-start items-center  hidden max-lg:flex'>
    <div className=' w-[100%]   justify-center   max-lg:flex-col'>
    <Mobileproductcard/>
    </div>
    </section>
        </div>
    )
}

export default Mobilesearch;