import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Tokenerrormodal } from '../Modals/Forms';
import Select from 'react-select';
import { Buttonloader } from '../Modals/Loaders';
import {BsSearch} from 'react-icons/bs';
import axios from 'axios';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Home from './Home';
import { Pricetips, Purchasetips, Bulkgoodstips, DownloadModal } from '../Modals/Tips';
import {Helmet} from "react-helmet";
import { IoIosAdd } from "react-icons/io";
import Nav from "../Modals/General/Nav";
// import { Bigadlink1, Bigadlink2, Bigadlink3, Smalladlink2,Smalladlink1, Smalladlink3, Adlink1, Adlink2, Adlink3 } from '../Modals/Adslinks.js';

const Firstpage = () => {
const navigate = useNavigate();
  const dispatch = useDispatch();
  const getSearchInputs = JSON.parse(localStorage.getItem("searchinputs"));
  const backgroundImages = [
    'https://res.cloudinary.com/dtthdh8tb/image/upload/v1728300443/Rectangle_242_k4pexq.png',
    'https://res.cloudinary.com/dtthdh8tb/image/upload/v1728300435/Rectangle_244_ldzryy.png',
    'https://res.cloudinary.com/dtthdh8tb/image/upload/v1728300434/Rectangle_243_duwlpv.png',
    'https://res.cloudinary.com/dtthdh8tb/image/upload/v1728300434/Rectangle_245_1_kqcvnl.png',
  ];

  const [randomImage, setRandomImage] = useState('');
  const modelImages = [
    'https://res.cloudinary.com/dtthdh8tb/image/upload/v1728301209/Rectangle_246-removebg-preview_hrc1nf.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_316-removebg-preview_ryecai.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_310-removebg-preview_gd5maj.png',
    'https://res.cloudinary.com/dtthdh8tb/image/upload/v1728301209/Rectangle_247__1_-removebg-preview_uopuad.png',
    'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425273/Default/Rectangle_303-removebg-preview_rph0lk.png',
  ];

  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [selectedOption, setSelectedOption] = useState(null);
  const [randomModelImage, setRandomModelImage] = useState('');
  const [signin, setSignin] = useState(false);
  const [nav, setNav] = useState(false);
  const [moveForwardOrAds, setMoveForwardOrAds] = useState(true);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  let university = JSON.parse(localStorage.getItem("universities"));

  if (!university) {
    university = {
      label: "All Universities",
      value: "All Universities",
     };
    localStorage.setItem("universities", JSON.stringify(university));
  }
    const openNav = ()=>{
      setNav(true)
    }
    const closeNav = ()=>{
      setNav(false)
    }
  const openLoading = ()=>{
    setLoading(true);
  }
  const closeLoading = ()=>{
    setLoading(false);
  }

  const handleDownloadClick = () => {
    setShowDownloadModal(true);
  };

  const closeDownloadModal = () => {
    setShowDownloadModal(false);
  };

  const axiosInstance = axios.create({
    baseURL: 'https://campusbuy-backend-nkmx.onrender.com',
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

  const accessedToken = JSON.parse(localStorage.getItem('userData'));
  if (accessedToken && accessedToken.accessToken) {
    setAuthToken(accessedToken.accessToken);
  }

  useEffect(()=>{
    setTimeout(()=>{
      handleDownloadClick()
    }, 15000)
  },[])
  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const wishlist = await axiosInstance.get("https://campusbuy-backend-nkmx.onrender.com/getwishlist");
          localStorage.setItem('wishlistcard', JSON.stringify(wishlist.data));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const notifications = await axiosInstance.get("https://campusbuy-backend-nkmx.onrender.com/getnotification");
          localStorage.setItem('notificationscard', JSON.stringify(notifications.data));
          localStorage.setItem('unreadnotification', JSON.stringify(true));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const conversations = await axiosInstance.get("https://campusbuy-backend-nkmx.onrender.com/getconversations");
          localStorage.setItem('conversationscard', JSON.stringify(conversations.data));
          localStorage.setItem('unreadmessage', JSON.stringify(true));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const callback = await axiosInstance.get("https://campusbuy-backend-nkmx.onrender.com/getcallback");
          localStorage.setItem('callbackcard', JSON.stringify(callback.data));
          localStorage.setItem('unreadcallback', JSON.stringify(true));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

  useEffect(() => {
    const getApis = async () => {
      try {
        if (accessedToken && accessedToken.accessToken) {
          const yourproducts = await axiosInstance.get("https://campusbuy-backend-nkmx.onrender.com/getyourproduct");
          localStorage.setItem('yourproductscard', JSON.stringify(yourproducts.data));
        }
      } catch (error) {
        console.error('Error getting APIs:', error);
      }
    };
    getApis();
  }, []);

 
 

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    setRandomImage(backgroundImages[randomIndex]);
    const modelIndex = Math.floor(Math.random() * modelImages.length);
    setRandomModelImage(modelImages[modelIndex]);
  }, []);

  const [filteredInputs, setFilteredInputs] = useState([]);

  const handleSearchChange = (newValue, actionMeta) => {
    if (actionMeta.action === 'input-change') {
      setSearchValue(newValue);
    } else if (actionMeta.action === 'select-option') {
      setSearchValue(newValue.label);
      setSelectedOption(newValue);
    }
  };
    const sendSearchKeyword = (searchKeyword) => dispatch({ type: 'SEND_SEARCH_KEYWORD', searchKeyword });
  const moveForward = async (e, term) => {
    if (e && e.preventDefault) {
      e.preventDefault(); // Prevents the default form submission
    }
    const keyword = typeof term === 'string' && term ? term : searchValue;
    const SEARCH_API_KEY = `https://campusbuy-backend-nkmx.onrender.com/searchproducts?university=${university.value}&search=${keyword}`;
    const SEARCH_API_KEYS = `https://campusbuy-backend-nkmx.onrender.com/searchproducts?search=${keyword}`;
    try {
      if(!keyword){
        navigate("#")
      }else{
        openLoading()
        const response = await axios.get(university.value === "All Universities"? SEARCH_API_KEYS : SEARCH_API_KEY);
        console.log(response)
        setSearchValue('');
        setSelectedOption(null);
        if(response.data){
          closeLoading()
        }
        await sendSearchKeyword(keyword);
        localStorage.setItem('searchkeyword', JSON.stringify(keyword));
        await localStorage.setItem('searchedproducts', JSON.stringify(response.data.data));
        navigate(`/search/${university.value}/${keyword}`)
      };
      
    } catch (error) {
      closeLoading()
      console.error('Error moving forward:', error);
      alert("No product found. Try a different word, or switch to All Universities.")
    }
  };

  const openAds = () => {
    // Open the external ad link in a new tab using window.open()
    setMoveForwardOrAds(false)
    window.open('https://psolsumoo.net/4/8022756', '_blank');
  };

  useEffect(() => {
    if (searchValue) {
      const filtered = getSearchInputs.filter(input =>
        input.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredInputs(filtered.map(input => ({ value: input, label: input })));
    } else {
      setFilteredInputs([]);
    }
  }, [searchValue, getSearchInputs]);

  const postProduct = async () => {
    if (accessedToken) {
      navigate('/createproductpage');
    } else {
      await openSignin();
      setTimeout(() => {
        navigate('/signin');
        closeSignin();
      }, 3000);
    }
  }
  const mainBG = {
    backgroundImage: `url('${randomImage}')`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height: '100%'
  };
  const mobileBG = {
    backgroundImage: `url('${randomImage}')`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '40%',
    height: '40%'
  };
  const openSignin = () => {
    setSignin(true);
  };

  const closeSignin = () => {
    setSignin(false);
  };
  
// Tips setup starts here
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

const [activeAffiliateslink1, setActiveAffiliateslink1] = useState(null);

const closeAffiliateslink1 = () => {
    setActiveAffiliateslink1(false);
};

const affiliateslink1Array = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomAffiliatelink1 = () => affiliateslink1Array[Math.floor(Math.random() * affiliateslink1Array.length)];const selectAffiliateslink1 = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomAffiliatelink1 = () => {
      const randomAffiliatelink1 = getRandomAffiliatelink1();
      setActiveAffiliateslink1(randomAffiliatelink1);
    };

    // Display a random tip 10 seconds after the page mounts
    const displayAffiliatelink1Timeout = setTimeout(() => {
      displayRandomAffiliatelink1();
    }, 10000);

    // Change the tip every 90 seconds
    const changeAffiliatelink1Interval = setInterval(() => {
      displayRandomAffiliatelink1();
    }, 90000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayAffiliatelink1Timeout);
      clearInterval(changeAffiliatelink1Interval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let affiliatelink1Component = null;

  if (activeAffiliateslink1 === 'Pricetips') {
    affiliatelink1Component = <Pricetips closeAffiliateslink={closeAffiliateslink1} />;
  } else if (activeAffiliateslink1 === 'Purchasetips') {
    affiliatelink1Component = <Purchasetips closeAffiliateslink={closeAffiliateslink1} />;
  } else if (activeAffiliateslink1 === 'Bulkgoodstips') {
    affiliatelink1Component = <Bulkgoodstips closeAffiliateslink={closeAffiliateslink1} />;
  }
  
  const [activeAffiliateslink2, setActiveAffiliateslink2] = useState(null);

const closeAffiliateslink2 = () => {
    setActiveAffiliateslink2(false);
};

const affiliateslink2Array = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomAffiliatelink2 = () => affiliateslink2Array[Math.floor(Math.random() * affiliateslink2Array.length)];const selectAffiliateslink2 = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomAffiliatelink2 = () => {
      const randomAffiliatelink2 = getRandomAffiliatelink2();
      setActiveAffiliateslink2(randomAffiliatelink2);
    };

    // Display a random tip 20 seconds after the page mounts
    const displayAffiliatelink2Timeout = setTimeout(() => {
      displayRandomAffiliatelink2();
    }, 10000);

    // Change the tip every 90 seconds
    const changeAffiliatelink2Interval = setInterval(() => {
      displayRandomAffiliatelink2();
    }, 90000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayAffiliatelink2Timeout);
      clearInterval(changeAffiliatelink2Interval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let affiliatelink2Component = null;

  if (activeAffiliateslink2 === 'Pricetips') {
    affiliatelink2Component = <Pricetips closeAffiliateslink={closeAffiliateslink2} />;
  } else if (activeAffiliateslink2 === 'Purchasetips') {
    affiliatelink2Component = <Purchasetips closeAffiliateslink={closeAffiliateslink2} />;
  } else if (activeAffiliateslink2 === 'Bulkgoodstips') {
    affiliatelink2Component = <Bulkgoodstips closeAffiliateslink={closeAffiliateslink2} />;
  }
  
  const [activeAffiliateslink3, setActiveAffiliateslink3] = useState(null);

const closeAffiliateslink3 = () => {
    setActiveAffiliateslink3(false);
};

const affiliateslink3Array = ['Pricetips', 'Purchasetips', 'Bulkgoodstips'];
const getRandomAffiliatelink3 = () => affiliateslink3Array[Math.floor(Math.random() * affiliateslink3Array.length)];const selectAffiliateslink3 = Math.floor(Math.random() * 3); 
useEffect(() => {
    const displayRandomAffiliatelink3 = () => {
      const randomAffiliatelink3 = getRandomAffiliatelink3();
      setActiveAffiliateslink3(randomAffiliatelink3);
    };

    // Display a random tip 30 seconds after the page mounts
    const displayAffiliatelink3Timeout = setTimeout(() => {
      displayRandomAffiliatelink3();
    }, 30000);

    // Change the tip every 90 seconds
    const changeAffiliatelink3Interval = setInterval(() => {
      displayRandomAffiliatelink3();
    }, 90000);

    // Clear the interval when the component unmounts
    return () => {
      clearTimeout(displayAffiliatelink3Timeout);
      clearInterval(changeAffiliatelink3Interval);
    };
  }, []); // Empty dependency array ensures that this effect runs only once on mount

let affiliatelink3Component = null;

  if (activeAffiliateslink3 === 'Pricetips') {
    affiliatelink3Component = <Pricetips closeAffiliateslink={closeAffiliateslink3} />;
  } else if (activeAffiliateslink3 === 'Purchasetips') {
    affiliatelink3Component = <Purchasetips closeAffiliateslink={closeAffiliateslink3} />;
  } else if (activeAffiliateslink3 === 'Bulkgoodstips') {
    affiliatelink3Component = <Bulkgoodstips closeAffiliateslink={closeAffiliateslink3} />;
  }

// Affiliate Links setup ends here

  return (
    <div className='cb-app'>
      <Helmet>
  {/* Other meta tags */}
  <meta property="og:url" content="https://campusify.net" />
  <meta property="og:title" content="Campusify: Buy and Sell Anything on Campus (Nigeria)" />
  <meta
    property="og:description"
    content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery."
  />
  <meta property="og:image" content="https://res.cloudinary.com/dtthdh8tb/image/upload/v1728298881/IMG-20240227-WA0015_wdparn.jpg" />
  {/* Add other Open Graph meta tags like og:site_name */}
    <meta property="og:title" content="Campusify" />
    <meta property="og:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta property="og:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    <meta property="og:url" content="https://campusify.net" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Campusify" />
    <meta name="twitter:description" content="The largest student-to-student online marketplace in Nigeria. Buy and sell anything from your fellow students. Textbooks, electronics, clothes, and more! Safe and secure platform with guaranteed delivery." />
    <meta name="twitter:image" content="https://res.cloudinary.com/dneejvhch/image/upload/v1716367819/Campusbuy/IMG-20240227-WA0015_tp12f4.jpg" />
    </Helmet>

<Header openNav={openNav} closeNav={closeNav}/>

      <main>
        <section className='cb-hero' aria-labelledby='cb-hero-title'>
          <div className='cb-hero-copy'>
            <h1 id='cb-hero-title' className='cb-hero-title'>
              Buy and sell on <em>campus</em>, student to student.
            </h1>
            <p className='cb-hero-sub'>
              Phones, laptops, clothes, rooms and more from students at your school. Find what you need, or list your own in minutes.
            </p>

            <div className='cb-search' role='search'>
              <BsSearch className='cb-search-icon' aria-hidden='true' />
              <form onSubmit={moveForward}>
                <Select
                  classNamePrefix='cb-select'
                  aria-label='Search for products or services'
                  value={selectedOption}
                  options={filteredInputs}
                  onInputChange={handleSearchChange}
                  onChange={handleSearchChange}
                  placeholder='Search phones, laptops, rooms, tutorials...'
                  isClearable
                  openMenuOnClick={false}
                  openMenuOnFocus={false}
                />
              </form>
              <button onClick={moveForward} type='submit' className='cb-search-btn' disabled={!searchValue}>
                {loading ? <Buttonloader /> : (<><BsSearch aria-hidden='true' /><span>Search</span></>)}
              </button>
            </div>

            <div className='cb-chips' aria-label='Popular searches'>
              {['Phones', 'Laptops', 'Clothes', 'Apartments', 'Bags', 'Tutorials'].map((term) => (
                <button key={term} type='button' className='cb-chip' onClick={() => moveForward(null, term)}>
                  {term}
                </button>
              ))}
            </div>

            <div className='cb-hero-cta'>
              <button onClick={postProduct} className='sell-something-button'>
                <IoIosAdd aria-hidden='true' /><span>Sell something</span>
              </button>
            </div>

            <div className='cb-trust'>
              <span>Secure escrow payment</span>
              <span>Campus logistics</span>
              <span>Premium listings</span>
            </div>
          </div>

          <div className='cb-hero-art'>
            {randomModelImage && <img src={randomModelImage} alt='' />}
            <div className='cb-hero-tag'>
              <span className='dot'>&#8358;</span>
              <span><strong>List in minutes</strong>Reach buyers at your school</span>
            </div>
          </div>
        </section>
      </main>

      <div>
        <Home/>
      </div>
    {showDownloadModal &&  <DownloadModal closeModal={closeDownloadModal} />}
      <div className={`nav-slide ${nav ? 'open' : ''}`}>
  <Nav closeModal={closeNav} setSignin={setSignin}/>
</div>
      <div >{signin && <div className='  border p-4'><Tokenerrormodal/></div>}</div>
      <div> <Footer/></div>
      {/* <!-- Start of HubSpot Embed Code --> */}
  <script type="text/javascript" id="hs-script-loader" async defer src="//js-eu1.hs-scripts.com/147038645.js"></script>
{/* <!-- End of HubSpot Embed Code --> */}
          </div>
    
  );
};

export default Firstpage;

