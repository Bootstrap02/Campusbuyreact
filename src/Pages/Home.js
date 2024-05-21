import React, {useState, useEffect} from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux'; 
import axios from 'axios';
import { Mobilecategories } from '../Components/Mobilecategories.js';
import { Trendingproductscards, Mobiletrendingproductscards } from '../Components/Productcards.js';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import {Helmet} from "react-helmet";


const Home = () => { 

  const backgroundImageStyle = {
    backgroundImage: `url('https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "8rem",
    color: "white",
  };
  //https://res.cloudinary.com/dvxey3ycn/image/upload/v1708504417/Default/Frame_203_1_vdjjtn.png
  let universities = JSON.parse(localStorage.getItem("universities"));

  if (!universities) {
      universities = {
          label: "University of Benin, Benin-city",
          value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(universities));
  }
  
  console.log(universities);
  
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
        // setTimeout(()=> {
        //    setPageloader(true)
        // }, 3000)
        const TRENDING_PRODUCTS_API_KEY = `https://campusbuy.onrender.com/getproducts?university=${universities.value}&premiumServices=true`

        const response = await axios.get(TRENDING_PRODUCTS_API_KEY);
        
        if (response.data) {
          localStorage.setItem('trendingproducts', JSON.stringify(response.data.data));
          console.log(response.data.data);
        }
      } catch (error) {
        if (error.response && error.response.status === 404) {
          // Handle 404 error - clear local storage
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
        // Handle error as needed
      }
    };
  
    const [activeTip, setActiveTip] = useState(null);

const closeTips = () => {
    setActiveTip(false);
};

const tipsArray = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomTip = () => tipsArray[Math.floor(Math.random() * tipsArray.length)];const selectTips = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomTip = () => {
      const randomTip = getRandomTip();
      setActiveTip(randomTip);
    };

    // Display a random tip 30 seconds after the page mounts
    const displayTipTimeout = setTimeout(() => {
      displayRandomTip();
    }, 30000);

    // Change the tip every 10 minutes
    const changeTipInterval = setInterval(() => {
      displayRandomTip();
    }, 600000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayTipTimeout);
      clearInterval(changeTipInterval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let tipComponent = null;

  if (activeTip === 'Pricetips') {
    tipComponent = <Pricetips closeTips={closeTips} />;
  } else if (activeTip === 'Purchasetips') {
    tipComponent = <Purchasetips closeTips={closeTips} />;
  } else if (activeTip === 'Bulkgoodstips') {
    tipComponent = <Bulkgoodstips closeTips={closeTips} />;
  }

  
  return (
    <div className='container mb-[5rem] '>
     <div className="application">
        <Helmet>
            <meta charSet="utf-8" />
            <title>Homepage:Buy and Sell Anything on Campus (Nigeria)</title>
            <link rel="canonical" href="https://campusify.net/home" />

            <meta property="og:type" content="website" />
            <meta property="og:title" content="Campusify - Student Trading Platform" />
            <meta property="og:description" content="The biggest student to student online trading platform in Nigeria. Buy and sell anything from your fellow students." />
            <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
            <meta property="og:url" content="https://campusify.net/home" />
            <meta property="og:site_name" content="Campusify" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Campusify - Student Trading Platform" />
            <meta name="twitter:description" content="The biggest student to student online trading platform in Nigeria. Buy and sell anything from your fellow students." />
            <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png" />
            <meta name="twitter:url" content="https://campusify.net" />
            <meta name="twitter:site" content="@campusify2" />            
            <script type="application/ld+json">
            {`
                {
                    "@context": "https://schema.org",
                    "@type": "Organization",
                    "name": "Campusify Enterprise",
                    "url": "https://campusify.net",
                    "logo": "https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png",
                    "sameAs": [
                      "https://www.facebook.com/Campusify Online Market",
                      "https://www.instagram.com/campusify21",
                      "https://www.twitter.com/@campusify2"
                    ]
                }
            `}
            </script>
        </Helmet>
    </div>

    <section className='home-wrapper-1 m-2 p-2 max-lg:hidden'>
      <div className='container-xxl  '>
        <div className='row'>
          <div className='col-6'>
          <div className='homepage-hot-categories p-3'>
            <div className=' flex flex-col gap-2'>
            <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]' style={{zIndex:'5000'}}>
  {tipComponent}
</div>
            <h2 className='header text-xl'><strong>Our Hot Categories</strong></h2>
            <div className='flex flex-col gap-1'>
             <p><NavLink onClick={()=>
             {fetchCategories("Apartments",API_KEY[0].APARTMENTS_API_KEY)}} className='text'>Apartments</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Phones",API_KEY[1].PHONES_API_KEY)}} className='text'>Phones</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Laptops",API_KEY[2].LAPTOPS_API_KEY)}} className='text'>Laptops</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Beds",API_KEY[3].BEDS_AND_FURNITURES_API_KEY)}} className='text'>Beds and Furnitures</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Clothes",API_KEY[4].CLOTHES_API_KEY)}} className='text'>Clothes</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Hairs",API_KEY[5].HAIRS_AND_WIGS_API_KEY)}} className='text'>Hairs and Wigs</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Tutorials",API_KEY[6].TUTORIALS_API_KEY)}} className='text'>Tutorials</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Generators",API_KEY[7].GENERATORS_API_KEY)}} className='text'>Generators</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Electriacal Applsinces",API_KEY[8].ELECTRICAL_APPLIANCES_API_KEY)}} className='text'>Electrical Appliances</NavLink></p>
             <p><NavLink onClick={()=>
             {fetchCategories("Textbooks",API_KEY[9].TEXTBOOKS_HANDOUT_AND_MATERIALS_API_KEY)}} className='text'>Textbooks, Handouts and Materials</NavLink></p>
            </div>
            </div>
            <div>
              <img src='https://res.cloudinary.com/dneejvhch/image/upload/v1697455241/Isioma_project/work/wow_s7fgmt.png' alt='anything' width={320}/>
              </div>
            </div>
            <div className='col-6'>
            
          </div>
          </div>
          <div className='col-6'>
        <div className='row homepage-hot-seller-deals justify-content-center'>
          <div className='col-5 best-sellers m-2  '>
           <div className='row'>
           <div className='col-7'> <Link><h6><u>Best sellers</u></h6></Link>
            <h5 className='text-black'>Home Interiors King-sized Beds</h5>
            <p className='text-black'>Get for as low as: <strong>NGN 120,000</strong> only</p>
            </div>
            <div className='col-5'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1701424575/Campusbuy/135086141_NzM2LTczNi1kM2ZmMzAyZjNm_mjzzks.webp' alt='bed' width={100}/></div>
           </div>
          </div>
          <div className='col-5 newest-products m-2  '>
           <div className='row'>
           <div className='col-7'> <Link><h6><u>Newest products</u></h6></Link>
            <h5 className='text-black'>Kritex Nigeria Limited</h5>
            <p className='text-black'>Laptop HP Pavilion Dv6 8GB Intel Core... <strong>NGN 125,000</strong> only</p>
            </div>
            <div className='col-5'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1701426246/Campusbuy/lenovo-laptops-thinkbook-16-gen-4-intel-hero_tngndc.webp' alt='bed' width={100}/></div>
           </div>
          </div>
          <div className='col-5 main-stores m-2  '>
           <div className='row'>
           <div className='col-7'> <Link><h6><u>Main stores</u></h6></Link>
            <h5 className='text-black'>Ofactor Technologies</h5>
            <p className='text-black'>Apple iPhone XS 256 GB Black <strong>NGN 210,000</strong> only</p>
            </div>
            <div className='col-5'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1701424575/Campusbuy/135086141_NzM2LTczNi1kM2ZmMzAyZjNm_mjzzks.webp' alt='bed' width={100}/></div>
           </div>
          </div>
          <div className='col-5 hot-deals  m-2 '>
           <div className='row'>
           <div className='col-7'><Link><h6><u>Hot deals</u></h6></Link>
            <h5 className='text-black'>Aluta General Merchandise</h5>
            <p className='text-black'>4.5kva Kemage Keystart Generator  <strong>NGN 200,000</strong> only</p>
            </div>
            <div className='col-5'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1701424576/Campusbuy/80472425_MTM2NS0xNTAwLWNkNmMxMGRiZWUtMQ_jy1xxw.webp' alt='bed' width={100}/></div>
           </div>
          </div>
        </div>
          </div>
        </div>
      </div>
    </section>

    <section className=' product-listings mt-[9.5rem] flex-col justify-start items-center  hidden max-lg:block'>

<header className='mobile categories-listing mt-2'>
<div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]' style={{zIndex:'5000'}}>
  {tipComponent}
</div>

<div
          className="flex justify-center items-center m-8  max-lg:m-2 max-lg:text-2xl rounded-sm text-4xl font-bold"
          style={backgroundImageStyle}
        >
          <h1>Welcome to Campusify</h1>
        </div>
  <div className='w-[100%] my-2 text-4xl max-lg:m-0 max-lg:text-xl  trending-products'>
    <h2>Our Categories</h2>
  </div>
<div className="container bg-[#001E2E] rounded-md p-3 ">
<div><Mobilecategories/></div>
</div>
</header>
</section>

    <br/>
    <div className='w-[100%] my-4 text-4xl max-lg:m-0 max-lg:text-xl  trending-products'>
        <h2>Trending Products</h2>
      </div>
    <section className=' product-listings m-2 p-2 max-lg:hidden'>
    <div className=' w-[100%] flex-wrap flex justify-center '>
    <Trendingproductscards/>
    </div>
    </section>
    <section className=' product-listings  flex-col justify-start items-center  hidden max-lg:flex'>
    <div className=' w-[100%]   justify-center   max-lg:flex-col'>
    <Mobiletrendingproductscards/>
    </div>
    </section>
    {/* {pageloader && <Pageloader/>} */}
    </div>
  )
}

export default Home