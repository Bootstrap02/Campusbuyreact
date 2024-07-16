// import React, { useState, useEffect } from 'react';
// import { NavLink, Link, useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import axios from 'axios';
// import PerfectScrollbar from 'react-perfect-scrollbar';
// import 'react-perfect-scrollbar/dist/css/styles.css';
// import { Mobilecategories } from '../Components/Mobilecategories.js';
// import Categories from '../Components/Categories.js';
// import {Trendingproducts} from '../Components/Trendingproducts.js';

// const Home = () => {
//   const backgroundImageStyle = {
//     backgroundImage: `url('https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png')`,
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     backgroundRepeat: "no-repeat",
//     minHeight: "8rem",
//     color: "white",
//   };

//   let universities = JSON.parse(localStorage.getItem("universities"));

//   if (!universities) {
//     universities = {
//       label: "University of Benin, Benin-city",
//       value: "University of Benin, Benin-city"
//     };
//     localStorage.setItem("universities", JSON.stringify(universities));
//   }

//   const API_KEY = {
//     APARTMENTS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Apartments`,
//     PHONES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Phones`,
//     BEDS_AND_FURNITURES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Beds and Furnitures`,
//     LAPTOPS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Laptops`,
//     GENERATORS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Generators`,
//     TUTORIALS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Tutorials`,
//     HAIRS_AND_WIGS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Hairs and Wigs`,
//     CLOTHES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Clothes`,
//     ELECTRICAL_APPLIANCES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Electrical Appliances`,
//     TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Textbooks, Handouts and Materials`,
//     ALL_PRODUCTS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}`,
//   };

//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [pageloader, setPageloader] = useState(null);

//   useEffect(() => {
//     const trendingProducts = async () => {
//       try {
//         const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${universities.value}&premiumServices=true`
//         const response = await axios.get(TRENDING_PRODUCTS_API_KEY);

//         if (response.data) {
//           localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
//           console.log(response.data.data);
//         }
//       } catch (error) {
//         if (error.response && error.response.status === 404) {
//           localStorage.removeItem('trendingproducts');
//           console.log('Trending products not found. Local storage cleared.');
//         } else {
//           console.error('Error fetching trending products:', error);
//         }
//       }
//     };

//     trendingProducts();
//   }, []);

//   const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

//   const fetchCategories = async (category, categoryApi) => {
//     try {
//       const response = await axios.get(categoryApi);
//       await sendSearchKeyword(category);
//       console.log(response.data)
//       await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
//       navigate(`/search/${universities.value}/${category}`);
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//       alert("No Products in this category yet")
//     }
//   };

//   return (
//     <div className='container mb-[5rem]'>
//       <h2 className='header text-xl my-4 text-white'><strong>Categories</strong></h2>
//       <div style={{ height: '500px' }} className='w-[100%] mb-4'>
//         <PerfectScrollbar>
//           <Categories className="" />
//         </PerfectScrollbar>
//       </div>

//       <section className='product-listings mt-[9.5rem] flex-col justify-start items-center hidden max-lg:block'>
//         <header className='mobile categories-listing mt-2'>
//           <div
//             className="flex justify-center items-center m-8 max-lg:m-2 max-lg:text-2xl rounded-sm text-4xl font-bold"
//             style={backgroundImageStyle}
//           >
//             <h1>Welcome to Campusify</h1>
//           </div>
//           <div className='w-[100%] my-2 text-4xl max-lg:m-0 max-lg:text-xl trending-products'>
//             <h2>Our Categories</h2>
//           </div>
//           <div className="container bg-[#001E2E] rounded-md p-3 ">
//             <div><Mobilecategories /></div>
//           </div>
//         </header>
//       </section>

//       <br />
//       <h2 className='header text-xl my-4 text-white'><strong>Trending Products</strong></h2>
//       <Trendingproducts className='mb-4'/>
//       <br /> <br/>
//       <h2 className='header text-xl my-4 text-white'><strong>Latest Arrivals</strong></h2>
//       <Trendingproducts className='mb-4' />
//     </div>
//   )
// }

// export default Home;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import PerfectScrollbar from 'react-perfect-scrollbar';
import 'react-perfect-scrollbar/dist/css/styles.css';
import { Mobilecategories } from '../Components/Mobilecategories.js';
import Categories from '../Components/Categories.js';
import { Trendingproducts } from '../Components/Trendingproducts.js';

const Home = () => {
  const backgroundImageStyle = {
    backgroundImage: `url('https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "8rem",
    color: "white",
  };

  let universities = JSON.parse(localStorage.getItem("universities"));

  if (!universities) {
    universities = {
      label: "University of Benin, Benin-city",
      value: "University of Benin, Benin-city"
    };
    localStorage.setItem("universities", JSON.stringify(universities));
  }

  const API_KEY = {
    APARTMENTS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Apartments`,
    PHONES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Phones`,
    BEDS_AND_FURNITURES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Beds and Furnitures`,
    LAPTOPS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Laptops`,
    GENERATORS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Generators`,
    TUTORIALS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Tutorials`,
    HAIRS_AND_WIGS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Hairs and Wigs`,
    CLOTHES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Clothes`,
    ELECTRICAL_APPLIANCES_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Electrical Appliances`,
    TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}&category=Textbooks, Handouts and Materials`,
    ALL_PRODUCTS_API_KEY: `https://campusbuy.onrender.com/getproducts?university=${universities.value}`,
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [pageloader, setPageloader] = useState(null);

  useEffect(() => {
    const trendingProducts = async () => {
      try {
        const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${universities.value}&premiumServices=true`
        const response = await axios.get(TRENDING_PRODUCTS_API_KEY);

        if (response.data) {
          localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
          console.log(response.data.data);
        }
      } catch (error) {
        if (error.response && error.response.status === 404) {
          localStorage.removeItem('trendingproducts');
          console.log('Trending products not found. Local storage cleared.');
        } else {
          console.error('Error fetching trending products:', error);
        }
      }
    };

    trendingProducts();
  }, []);

  const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });

  const fetchCategories = async (category, categoryApi) => {
    try {
      const response = await axios.get(categoryApi);
      await sendSearchKeyword(category);
      console.log(response.data)
      await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
      navigate(`/search/${universities.value}/${category}`);
    } catch (error) {
      console.error('Error fetching categories:', error);
      alert("No Products in this category yet")
    }
  };

  return (
    <div className='container mb-[5rem]'>
      <h2 className='header text-xl my-4 text-white'><strong>Categories</strong></h2>
      <div style={{ height: '500px' }} className='w-[100%] mb-4'>
        <PerfectScrollbar>
          <Categories className="" />
        </PerfectScrollbar>
      </div>

      <section className='product-listings mt-[9.5rem] flex-col justify-start items-center hidden max-lg:block'>
        <header className='mobile categories-listing mt-2'>
          <div
            className="flex justify-center items-center m-8 max-lg:m-2 max-lg:text-2xl rounded-sm text-4xl font-bold"
            style={backgroundImageStyle}
          >
            <h1>Welcome to Campusify</h1>
          </div>
          <div className='w-[100%] my-2 text-4xl max-lg:m-0 max-lg:text-xl trending-products'>
            <h2>Our Categories</h2>
          </div>
          <div className="container bg-[#001E2E] rounded-md p-3 ">
            <div><Mobilecategories /></div>
          </div>
        </header>
      </section>

      <br />
      <h2 className='header text-xl my-4 text-white'><strong>Trending Products</strong></h2>
      <Trendingproducts className='mb-4'/>
      <br /> <br/>
      <h2 className='header text-xl my-4 text-white'><strong>Latest Arrivals</strong></h2>
      <Trendingproducts className='mb-4' />
    </div>
  )
}

export default Home;
