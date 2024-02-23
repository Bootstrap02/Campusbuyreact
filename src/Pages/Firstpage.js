import React, { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Firstheader } from '../Components/Subheaders';
import { Minifooter } from '../Components/Subheaders';
import {universities} from '../Constants/Universities';
import Select from 'react-select';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';


const Firstpage = () => {

  const navigate=useNavigate();
  const backgroundImages = [
  'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023585/Default/Rectangle284_nwr2av_ixulph.jpg',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023585/Default/Rectangle283_cg0ya0_xxvbhl.jpg',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023583/Default/Rectangle282_jjals7_ql1n2f.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023581/Default/Rectangle281_e14kee_rvsk8y.webp',

];
  const [randomImage, setRandomImage] = useState('');
  const modelImages = [
'https://res.cloudinary.com/dneejvhch/image/upload/v1708535029/Campusbuy/785549dd-e0a0-436f-8d67-c15433942af1-removebg-preview_otr46n.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_318-removebg-preview_b9sdli.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_316-removebg-preview_ryecai.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425271/Default/Rectangle_310-removebg-preview_gd5maj.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425272/Default/Rectangle_305-removebg-preview_mhiebu.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425272/Default/Rectangle_306-removebg-preview_mblkxy.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425272/Default/Rectangle_314-removebg-preview_wzdgpj.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425273/Default/Rectangle_303-removebg-preview_rph0lk.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425272/Default/Rectangle_312-removebg-preview_ww8ikn.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425290/Default/Rectangle_300-removebg-preview_u1ilgl.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707425291/Default/Rectangle_304-removebg-preview_uigdgb.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023542/Default/Rectangle_288_mvlnvq_qqsv4y.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023400/Default/Rectangle_305_twprw2.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023399/Default/Rectangle_304_pmcvj8.png',
'https://res.cloudinary.com/djj8xwuzn/image/upload/v1707023367/Default/Rectangle_290_mp2slt.png',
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
      <div className='flex  justify-between  p-4 max-lg:hidden'>
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>

      <div className='flex gap-2 items-center'>
          <NavLink><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={70} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-xl'>Campusify</strong></h2>
        </div>
        <div className='text-white'>
          <Firstheader />
        </div>
        <div><button onClick={loginOrOut} className='text-white text-bold'>{accessedToken ? 'Sign Out' : 'Sign Up/Sign In'}</button></div>
      </div>
      <div className='flex justify-between items-center max-lg:hidden'>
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
          <span className='text-4xl text-bold text-[#D27681]'>
            please select your university, polytechnic, or college of education and enter campusify.
          </span>
          <p className='text-xl text-white'>
            the most reliable platform for university, polytechnic, monotechnic, and all tertiary institutions campus trading
          </p>
        </div>
      </div>
      <div className='w-[35%]'><img src={randomModelImage} alt='random model' /></div>
    </div>

      

      <div className='hidden max-lg:block'>
        
      <div className='flex  justify-between  p-3'>
      <div className='w-[30%]   all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
      <div className='flex flex-col gap-1 '>
          <NavLink to='/'><img src='https://res.cloudinary.com/dvxey3ycn/image/upload/v1708467466/Default/Group_85_r6n2ki.png' width={50} alt='logo'/></NavLink>
       <p><strong className='text-[#363D94]'>Campusify</strong></p>
        </div>
        <div>
          <Firstheader />
        </div>
        <div><a onClick={loginOrOut} className='text-white text-bold'>{accessedToken ? 'Sign Out' : 'Sign Up/Sign In'}</a></div>
      </div>
      
      <div className='flex flex-col justify-center gap-4 items-center  p-2'>
      <div className='mt-[4rem]'>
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
<div className='  mt-[3rem] flex flex-col gap-4 '><span className='text-[2rem] text-bold text-[#D27681]'> please select your university, polytechnic, or college of education and enter campusify..</span>
<p className='text-xl text-white'>the most reliable platform for university, polytechnic, monotechnic and all tertiary institutions campus trading</p></div>

      </div>
<div style={{position:"fixed", top: "50%", left: "60%", zIndex:"-1000"}} className='w-[50%]  my-[4rem]'><img src={randomModelImage}/></div>

      </div>
      </div>
      <div> <Minifooter/></div>
          </div>
    
  );
};

export default Firstpage;

