import React, { useEffect} from 'react';
import { BrowserRouter, Routes, Route,  } from 'react-router-dom';
import './App.css';
import Layout from './Components/Layout';
import Home from './Pages/Home';
import {About} from './Pages/About';
import Search from './Pages/Search';
import Contact from './Pages/Contact';
import {Signup, Signin, Forgotpassword, Resetpassword} from './Pages/Signup';
import EmploymentForm from './Pages/Useguide';
import Mainpage from './Pages/Accessories/Mainpage';
import FAQs from './Pages/FAQs';
import { Createproductpage, Uploadproductimage } from './Pages/Createproductpage'
import { Trendingproductpage, Productpage, } from './Pages/Productpage';
import {  Editproductpage } from './Pages/Editproductpage';
import {  Newconversationpage } from './Pages/Newconversationpage';
import Newproduct from './Pages/Newproduct';
 import Firstpage from './Pages/Firstpage';

function App() {

  let university = JSON.parse(localStorage.getItem("universities"));

  if (!university) {
      university = {
          label: "University of Benin, Benin-city",
          value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(university));
  }
  console.log(university);
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Firstpage />}/>
        <Route path="/" element={<Layout />}>
          <Route path="/home" element= {<Home />}/> 
          <Route path='/search/:university/:title' element= {<Search />}/>          
<Route path='/trendingproductpage/:id/:title' element={<Trendingproductpage />}/>
<Route path='/productpage/:id/:title' element={<Productpage />}/>
<Route path='/editproductpage/:id/:title' element={<Editproductpage />}/>
<Route path='/newproduct/:id/:title' element={<Newproduct />}/>
        </Route>
        <Route path='/mainpage/:id' element= {<Mainpage />}/>
        <Route path='/signup' element= {<Signup />}/>
        <Route path='/signin' element= {<Signin />}/>
        <Route path='/forgotpassword' element= {<Forgotpassword />}/>
        <Route path='/resetpassword' element= {<Resetpassword />}/>
        <Route path='/about' element= {<About />}/>
        <Route path='/newconversationpage/:id' element={<Newconversationpage />}/>
        <Route path='/contact' element= {<Contact />}/>
        <Route path='/faqs' element= {<FAQs />}/>
        <Route path='/createproductpage' element= {<Createproductpage />}/>
        <Route path='/uploadproductimage' element= {<Uploadproductimage />}/>
        <Route path='/useguide' element= {<EmploymentForm />}/>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
