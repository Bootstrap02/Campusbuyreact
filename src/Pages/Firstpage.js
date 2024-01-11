import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux'; 
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Firstheader } from '../Components/Subheaders';
import { Minifooter } from '../Components/Subheaders';
import axios from 'axios';
import Select from 'react-select';
import { Pricetips, Purchasetips, Bulkgoodstips } from '../Modals/Tips';


const Firstpage = () => {
  
  const navigate=useNavigate();
  const backgroundImages = [
  'https://res.cloudinary.com/dneejvhch/image/upload/v1702923189/Campusbuy/Rectangle282_jjals7.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702923184/Campusbuy/Rectangle281_e14kee.webp',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702923224/Campusbuy/Rectangle284_nwr2av.jpg',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702923226/Campusbuy/Rectangle283_cg0ya0.jpg'
];
  const [randomImage, setRandomImage] = useState('');
  const modelImages = [
'https://res.cloudinary.com/dneejvhch/image/upload/v1702967639/Campusbuy/Rectangle_290_nlqol3.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702967639/Campusbuy/Rectangle_291_yilcyz.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702967639/Campusbuy/Rectangle_288_mvlnvq.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702967639/Campusbuy/Rectangle_292_jimjt4.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702967638/Campusbuy/Rectangle_289_hvqdza.png',
'https://res.cloudinary.com/dneejvhch/image/upload/v1702923187/Campusbuy/Rectangle278_mhr17c.png'
];

const [universities, setUniversities] = useState([])
  const [randomModelImage, setRandomModelImage] = useState('');
  const API_KEY = 'https://campusbuy.onrender.com/getuniversities'
  const CATEGORIES_API_KEY = 'https://campusbuy.onrender.com/getcategories'

  const dispatch = useDispatch()
  const getSchools = (university)=> dispatch({ type:'GET_UNIVERSITIES', schools : university })
  const sendCategories =(categories)=> dispatch({ type:'SEND_CATEGORIES', categories : categories })

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * backgroundImages.length);
    setRandomImage(backgroundImages[randomIndex]);
  
    const modelIndex = Math.floor(Math.random() * modelImages.length);
    setRandomModelImage(modelImages[modelIndex]);
  
    const fetchUniversities = async () => {
      try {
        const response = await axios.get(API_KEY);
        setUniversities(response.data);
        getSchools(response.data); // Pass the updated data directly
        console.log(response.data);
      } catch (error) {
        console.error('Error fetching universities:', error);
        // Handle error as needed
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await axios.get(CATEGORIES_API_KEY);
        sendCategories(response.data); // Pass the updated data directly
        console.log(response.data);
      } catch (error) {
        console.error('Error fetching categories:', error);
        // Handle error as needed
      }
    };
  
    fetchCategories();
  
    fetchUniversities();
  }, []);
  
  const [selectedOption, setSelectedOption] = useState(null);



  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
  };

const allUniversities= useSelector(state => state.schools.universities)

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
          <NavLink><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1697441550/Design_Portfolio/logo_uzgltv.png' width={70} alt='logo'/></NavLink>
       <h2><strong className='text-[#363D94] text-xl'>Campusbuy</strong></h2>
        </div>
        <div className='text-white'>
          <Firstheader />
        </div>
        <div><a onClick={loginOrOut} className='text-white text-bold'>{accessedToken ? 'Sign Out' : 'Sign Up/Sign In'}</a></div>
      </div>
      <div className='flex justify-between items-center max-lg:hidden'>
      <div className='w-[60%] mt-[-6rem]'>
        
        <div className="search-container flex w-[100%]">
      <Select className='w-[100%]  rounded-md border-2 border-black'
        value={selectedOption}
        onChange={handleChange}
        options={allUniversities.map((university) => ({
          value: university.fullname,
          label: university.fullname,
        }))}
        placeholder="Search for your School..."
        isClearable
      />
<NavLink to='/home'><button className="search-button p-2 bg-[#FFD700] border-2 rounded-md border-black" onClick={() => console.log(selectedOption)}>Search</button>
</NavLink></div>
        <div className='m-4 mt-[2rem] flex flex-col gap-4 '>
          <span className='text-4xl text-bold text-[#D27681]'>
            do business with your neighbours and colleagues through campusbuy.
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
      <div className='w-[25%]  max-lg:w-[30%] all-round-tips rounded-lg bg-[rgba(255, 255, 255, 0.8)]'>
  {tipComponent}
</div>
      <div className='flex flex-col gap-1 '>
          <NavLink to='/'><img src='https://res.cloudinary.com/dneejvhch/image/upload/v1697441550/Design_Portfolio/logo_uzgltv.png' width={50} alt='logo'/></NavLink>
       <p><strong className='text-[#363D94]'>Campusbuy</strong></p>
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
        options={allUniversities.map((university) => ({
          value: university.fullname,
          label: university.fullname,
        }))}
        placeholder="Search for your school..."
        isClearable
      />
<NavLink to='/home'><button className="search-button p-2 bg-[#FFD700] border-2 rounded-md border-black" onClick={() => console.log(selectedOption)}>Search</button>
</NavLink></div></div>
<div className='  mt-[3rem] flex flex-col gap-4 '><span className='text-[2rem] text-bold text-[#D27681]'>do business with your neighbours and colleagues through campusbuy.</span>
<p className='text-xl text-white'>the most reliable platform for university, polytechnic, monotechnic and all tertiary institutions campus trading</p></div>

      </div>
<div className='w-[50%]  my-[4rem]'><img src={randomModelImage}/></div>

      </div>
      </div>
      <div> <Minifooter/></div>
          </div>
    
  );
};

export default Firstpage;

