import React, { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Firstheader } from '../Components/Subheaders';
import { Minifooter } from '../Components/Subheaders';
import {universities} from '../Constants/Universities';
import Select from 'react-select';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';
import {Helmet} from "react-helmet";

const Firstpage = () => {

  const navigate=useNavigate();
  const backgroundImages = [
  'https://res.cloudinary.com/dneejvhch/image/upload/v1708949354/Campusbuy/Group_220_opz2ug.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1708949347/Campusbuy/Rectangle_308_zipoy3.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1708947285/Campusbuy/Rectangle_283_ivm0gu.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1708968076/Campusbuy/Group_220_zh2plc.png',

];
  const [randomImage, setRandomImage] = useState('');
  const modelImages = [
'https://res.cloudinary.com/dneejvhch/image/upload/v1708947799/Campusbuy/Rectangle_309-removebg-preview_k64ihn.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_316-removebg-preview_ryecai.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_310-removebg-preview_gd5maj.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1708947630/Campusbuy/Rectangle_311-removebg-preview_cvsott.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425273/Default/Rectangle_303-removebg-preview_rph0lk.png',
];



  const [randomModelImage, setRandomModelImage] = useState('');
  const [formValid, setFormValid] = useState(false);
  
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    setRandomImage(backgroundImages[randomIndex]);
  
    const modelIndex = Math.floor(Math.random() * modelImages.length);
    setRandomModelImage(modelImages[modelIndex]);
  }, []);
  
  const [selectedOption, setSelectedOption] = useState(null);



  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
    setFormValid(!!selectedOption);
  };
  

  const Universities = ()=>{
    localStorage.setItem('universities', JSON.stringify(selectedOption));
    console.log(selectedOption.value)
  }

  const mainBG = {
    backgroundImage: `url('${randomImage}')`,
    backgroundSize: 'cover', // or 'contain' based on your preference
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center center',
    width: '100%',
    height:'100%'
  };
  



  const accessedToken =   JSON.parse(localStorage.getItem('userData'));
   const Signout= async() => {
    try{
     await localStorage.removeItem('userData');
     await localStorage.removeItem('wishlistcard');
     await localStorage.removeItem('notificationscard');
     await localStorage.removeItem('yourproductscard');
     await localStorage.removeItem('callbackcard');
     await localStorage.removeItem('usercard');
     
      navigate('/');
}catch (error){
      console.error('Error signing out Account:', error);
    }
    
  }

  const loginOrOut = () =>{
    if(accessedToken){
      Signout();
  }else{
    navigate('/signin')
  }
}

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
    <div className='' style={mainBG}>
      <div className="application">
        <Helmet>
            <meta charSet="utf-8" />
            <title>Firstpage:Buy and Sell Anything on Campus (Nigeria)</title>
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

      <div className='flex  justify-between items-center  p-4 max-lg:hidden'>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

      <div className='flex gap-2 items-center'>
          <NavLink><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
       <h2><strong className='text-[#4d56d1] text-xl'>Campusify</strong></h2>
        </div>
        <div className='text-white'>
          <Firstheader />
        </div>
        <div><button onClick={loginOrOut} className='text-white text-bold'>{accessedToken ? 'Sign Out' : 'Sign Up/Sign In'}</button></div>
      </div>
      <div className='flex justify-between items-center max-lg:hidden my-[6rem]'>
      <div className='w-[60%] mt-[-6rem]'>
        
        <div className="search-container flex w-[100%]">
      <Select className='w-[100%]  rounded-md border-2 border-black'
        value={selectedOption}
        onChange={handleChange}
        options={universities.map((university) => ({
          value: university.title,
          label: university.title,
        }))}
        placeholder="Search for your School..."
        isClearable
      />
<NavLink to={formValid ? '/home' : '#'}>
  <button
    className="search-button p-2 bg-[#FFD700] border-2 rounded-md border-black"
    onClick={Universities}
    disabled={!formValid}
  >
    Search
  </button>
</NavLink></div>
        <div className='m-4 mt-[2rem] flex flex-col gap-4 '>
          <span style={{fontFamily:"merriweather"}} className='text-4xl text-bold text-white'>
            please select your university, polytechnic, or college of education and enter campusify.
          </span>
          <p className='text-xl text-white'>
            the most reliable platform for university, polytechnic, monotechnic, and all tertiary institutions campus trading
          </p>
        </div>
      </div>
      <div className='w-[35%]'><img src={randomModelImage} alt='random model' /></div>
    </div>

      

      <div className='hidden max-lg:block pb-[25rem]'>
        
      <div className='flex  justify-between items-center  p-3'>
      <div className='w-[30%]   all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
      <div className='flex flex-col gap-1 '>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={50} alt='logo'/></NavLink>
       <p><strong className='text-[#4d56d1]'>Campusify</strong></p>
        </div>
        <div>
          <Firstheader />
        </div>
        <div><a onClick={loginOrOut} className='text-white text-bold'>{accessedToken ? 'Sign Out' : 'Sign Up/Sign In'}</a></div>
      </div>
      
      <div className='flex flex-col justify-center gap-4 items-center  p-2 my-[2rem]'>
      <div className='mt-[4rem]'  style={{zIndex:"2000"}}>
      <div className='w-[100%] '><div className="search-container flex w-[100%]">
      <Select className='w-[100%]  rounded-md border-2 border-black'
        value={selectedOption}
        onChange={handleChange}
        options={universities.map((university) => ({
          value: university.title,
          label: university.title,
        }))}
        placeholder="Search for your school..."
        isClearable
      />
<NavLink to={formValid ? '/home' : '#'}>
  <button
    className="search-button p-2 bg-[#FFD700] border-2 rounded-md border-black"
    onClick={Universities}
    disabled={!formValid}
  >
    Search
  </button>
</NavLink></div></div>
<div className='  mt-[3rem] flex flex-col gap-4 '><span style={{fontFamily:"merriweather"}} className='text-[28px] text-bold text-white'> please select your university, polytechnic, or college of education and enter campusify..</span>
<p className='text-lg text-white'>the most reliable platform for university, polytechnic, monotechnic and all tertiary institutions campus trading</p></div>

      </div>
<div style={{position:"fixed", top: "40%", left: "60%", zIndex:"1000"}} className='w-[50%]  my-[4rem]'><img src={randomModelImage}/></div>

      </div>
      </div>
      <div> <Minifooter/></div>
          </div>
    
  );
};

export default Firstpage;

