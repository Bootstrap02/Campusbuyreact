import React, { useEffect, lazy, Suspense} from 'react';
import { Pageloader } from "./Modals/Loaders";
import { BrowserRouter, Routes, Route,  } from 'react-router-dom';
import './App.css';
import axios from 'axios';
import Layout from './Components/Layout';
import {About} from './Pages/About';
import Contact from './Pages/Contact';
import {Signup, Signin, Forgotpassword, Resetpassword} from './Pages/Signup';
import EmploymentForm from './Pages/Useguide';
// import Mystore from './Pages/Accessories/Mystore';
import FAQs from './Pages/FAQs';
import { Createproductpage, Uploadproductimage } from './Pages/Createproductpage'
import {  Editproductpage } from './Pages/Editproductpage';
import {  Yourproductspage } from './Pages/Yourproductspage';
import Newproduct from './Pages/Newproduct';
import Search from './Pages/Search';
import Mainpage from  './Pages/Accessories/Mainpage';
import {Trendingproductpage, Productpage } from   './Pages/Productpage';
import Store from './Pages/Links/Store';
import { Signuplink } from './Pages/Links/Signuplink';
// set PORT=3001 && npm start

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
<Route path='/trendingproductpage/:id/:title' element={<Trendingproductpage />}/>
<Route path='/productpage/:id/:title' element={<Productpage />}/>
<Route path='/yourproductspage/:id/:title' element={<Yourproductspage />}/>
<Route path='/newproduct/:id/:title' element={<Newproduct />}/>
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