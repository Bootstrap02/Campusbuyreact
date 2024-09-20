import React, { useEffect, lazy, Suspense} from 'react';
import { Pageloader } from "./Modals/Loaders";
import { BrowserRouter, Routes, Route,  } from 'react-router-dom';
import './App.css';
import axios from 'axios';
import Layout from './Components/Layout';
import {About} from './Pages/About';
import {Yourreferrals} from './Pages/Accessories/Yourreferrals';
import Contact from './Pages/Contact';
import {Signup, Signin, Forgotpassword, Resetpassword} from './Pages/Signup';
import EmploymentForm from './Pages/Useguide';
import FAQs from './Pages/FAQs';
import { Createproductpage } from './Pages/Createproductpage'
import {  Editproductpage } from './Pages/Editproductpage';
import {  Yourproductspage } from './Pages/Yourproductspage';
import Newproduct from './Pages/Newproduct';
import Search from './Pages/Search';
import Mainpage from  './Pages/Accessories/Mainpage';
import {Trendingproductpage, Productpage } from   './Pages/Productpage';
import Store from './Pages/Links/Store';
import { Signuplink } from './Pages/Links/Signuplink';

const Firstpage = lazy(() => import("./Pages/Firstpage"));


function App() {
  let university = JSON.parse(localStorage.getItem("universities"));

  if (!university) {
      university = {
          label: "University of Benin, Benin-city",
          value: "University of Benin, Benin-city"
      };
      localStorage.setItem("universities", JSON.stringify(university));
  }
 
  return (
    <>
    
    <BrowserRouter>
    <Routes>
    <Route
          path="/"
          element={
            <Suspense fallback={<Pageloader/>}>
              <Firstpage />
            </Suspense>
          }
        />
        <Route path="/" element={<Layout />}>
<Route path='/trendingproductpage/:slug/:id/:title' element={<Trendingproductpage />}/>
<Route path='/productpage/:slug/:id/:title' element={<Productpage />}/>
<Route path='/yourproductspage/:title/:id' element={<Yourproductspage />}/>
<Route path='/newproduct/:title/:id' element={<Newproduct />}/>
{/* <Route path='/mystore/:id' element= {<Mystore />}/> */}
        </Route>
        <Route path='/store/:id' element={<Store />}/>
        <Route path='/signuplink/:id' element={<Signuplink />}/>
        <Route path='/editproductpage/:id/:title' element={<Editproductpage />}/>
        <Route path='/search/:university/:title' element= {<Search />}/>          
        <Route path='/mainpage/:id' element= {<Mainpage />}/>
        <Route path='/signup' element= {<Signup />}/>
        <Route path='/signin' element= {<Signin />}/>
        <Route path='/forgotpassword' element= {<Forgotpassword />}/>
        <Route path='/resetpassword' element= {<Resetpassword />}/>
        <Route path='/about' element= {<About />}/>
        <Route path='/yourreferrals' element= {<Yourreferrals />}/>
        <Route path='/contact' element= {<Contact />}/>
        <Route path='/faqs' element= {<FAQs />}/>
        <Route path='/createproductpage' element= {<Createproductpage />}/>
        <Route path='/useguide' element= {<EmploymentForm />}/>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;



// CastError: Cast to ObjectId failed for value "undefined" (type string) at path "_id" for model "User"
//     at ObjectId.cast (/opt/render/project/src/node_modules/mongoose/lib/schema/objectid.js:250:11)
//     at SchemaType.applySetters (/opt/render/project/src/node_modules/mongoose/lib/schematype.js:1219:12)
//     at SchemaType.castForQuery (/opt/render/project/src/node_modules/mongoose/lib/schematype.js:1631:15)
//     at cast (/opt/render/project/src/node_modules/mongoose/lib/cast.js:375:32)
//     at Query.cast (/opt/render/project/src/node_modules/mongoose/lib/query.js:4910:12)
//     at Query._castConditions (/opt/render/project/src/node_modules/mongoose/lib/query.js:2232:10)
//     at model.Query._findOneAndUpdate (/opt/render/project/src/node_modules/mongoose/lib/query.js:3304:8)
//     at model.Query.exec (/opt/render/project/src/node_modules/mongoose/lib/query.js:4430:28)
//     at process.processTicksAndRejections (node:internal/process/task_queues:95:5)
//     at async uploadImages (/opt/render/project/src/Controllers/usersCtrl.js:592:26) {
//   stringValue: '"undefined"',
//   messageFormat: undefined,
//   kind: 'ObjectId',
//   value: 'undefined',
//   path: '_id',
//   reason: BSONError: Argument passed in must be a string of 12 bytes or a string of 24 hex characters or an integer
//       at new ObjectId (/opt/render/project/src/node_modules/bson/lib/bson.cjs:2055:23)
//       at castObjectId (/opt/render/project/src/node_modules/mongoose/lib/cast/objectid.js:25:12)
//       at ObjectId.cast (/opt/render/project/src/node_modules/mongoose/lib/schema/objectid.js:248:12)
//       at SchemaType.applySetters (/opt/render/project/src/node_modules/mongoose/lib/schematype.js:1219:12)
//       at SchemaType.castForQuery (/opt/render/project/src/node_modules/mongoose/lib/schematype.js:1631:15)
//       at cast (/opt/render/project/src/node_modules/mongoose/lib/cast.js:375:32)
//       at Query.cast (/opt/render/project/src/node_modules/mongoose/lib/query.js:4910:12)
//       at Query._castConditions (/opt/render/project/src/node_modules/mongoose/lib/query.js:2232:10)
//       at model.Query._findOneAndUpdate (/opt/render/project/src/node_modules/mongoose/lib/query.js:3304:8)
//       at model.Query.exec (/opt/render/project/src/node_modules/mongoose/lib/query.js:4430:28),
//   valueType: 'string',
//   model: Model { User }
// }
// PUT /uploaduserimage/undefined 500 2298.132 ms - 35