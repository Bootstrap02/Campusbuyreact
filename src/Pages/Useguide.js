import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";
import "../styles.css";
import { useState, useEffect} from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EmploymentForm = () => {
  const getInitialState = () => {
    const value = "Please select";
    return value;
  };
  
  // const maritalStatusInitialState = () => {
  //   const value = "Please select";
  //   return value;
  // };
  
  // const employmentStatusInitialState = () => {
  //   const value = "Please select";
  //   return value;
  // };

  // const employmentTypeInitialState = () => {
  //   const value = "Please select";
  //   return value;
  // };

  const [profileImage, setProfileImage] = useState(null);
  const [signatureImage, setSignatureImage] = useState(null);
  const [ error, setError] = useState({});

  // const [ sex, setSex] = useState(sexInitialState);
  // const [ maritalStatus, setMaritalStatus] = useState(maritalStatusInitialState);
  // const [ employmentStatus, setEmploymentStatus] = useState(employmentStatusInitialState);
  // const [ employmentType, setEmploymentType] = useState(employmentTypeInitialState);


  const [data, setData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    mobile: "",
    mobile2: "",
    sex: getInitialState,
    university: "",
    position: "",
    employmentStatus: getInitialState,
    maritalStatus: getInitialState,
    employmentType: getInitialState,
    address: "",
    details: "",
  });

  // const handleSex = (e) => {
  //   setSex(e.target.value);
  // };

  // const handleMaritalStatus = (e) => {
  //   setMaritalStatus(e.target.value);
  // };

  // const handleEmploymentStatus = (e) => {
  //   setEmploymentStatus(e.target.value);
  // };

  // const handleEmploymentType = (e) => {
  //   setEmploymentType(e.target.value);
  // };

  const handleChange = (e) => {
    console.log(e.target.value);
    const { id, value } = e.target;
    setData((prevData) => ({ ...prevData, [id]: value }));
  };

  const uploadProfileImage = (e) => {
    setProfileImage(URL.createObjectURL(e.target.files[0]));
  };

  const uploadSignatureImage = (e) => {
    setSignatureImage(URL.createObjectURL(e.target.files[0]));
  };

  // Form validation
  const validate = () => {
    let proceed = true;
    let validationErrors = {}

    if (!profileImage) {
      proceed = false;
      validationErrors.profileImage = "Please upload your picture"
    }

    if (!data.firstname.trim()) {
      proceed = false;
      validationErrors.firstname = "First name is required"
    }

    if (!data.lastname.trim()) {
      proceed = false;
      validationErrors.lastname = "Last name is required"
    }

    if (!data.email.trim()) {
      proceed = false;
      validationErrors.email = "Email is required"
    } else if (!/^[a-zA-Z0-9]+@[a-zA-Z0]+\.[A-Za-z]+$/.test(data.email)) {
      proceed = false;
      validationErrors.email("Please enter a valid email address!");
    }

    if (!data.mobile.trim()) {
      proceed = false;
      validationErrors.mobile = "Phone number is required"
    }

    if (!data.sex || data.sex === "Please select") {
      proceed = false;
      validationErrors.sex = "Please select your gender"
    }

    if (!data.maritalStatus || data.maritalStatus === "Please select") {
      proceed = false;
      validationErrors.maritalStatus = "Please select your marital status"
    }

    if (!data.university.trim()) {
      proceed = false;
      validationErrors.university = "University is required"
    }

    if (!data.position.trim()) {
      proceed = false;
      validationErrors.position = "Please enter the position you are applying for"
    }

    if (!data.employmentStatus || data.employmentStatus === "Please select") {
      proceed = false;
      validationErrors.employmentStatus = "Please select your employment status"
    }

    if (!data.employmentType || data.employmentType === "Please select") {
      proceed = false;
      validationErrors.employmentType = "Please select your employment type"
    }

    if (!data.address.trim()) {
      proceed = false;
      validationErrors.address = "Please enter your address"
    }

    if (!data.details.trim()) {
      proceed = false;
      validationErrors.details = "Please enter a brief description"
    }

    if (!signatureImage) {
      proceed = false;
      validationErrors.signatureImage = "Please upload your signature"
    }

    setError(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      toast.success('Form Submitted Successfully');
    }


    return proceed;

  }



  const handleSubmit = async (e) => {
    e.preventDefault();
    validate();

    // if (validate()) {
    //  const response = await axios.post('https://www.campusbuy.on.render.com/createemployees', data)
    //   console.log(response.data);
    // }

  };

  // useEffect((e) => {
  //   e.preventDefault();
  //   handleSubmit();

  // }, []);

  return (
    <>
      <div>
        <ToastContainer />
        <div className="mb-8">
          <Link to="/">
            <img src={Logo} alt="Logo" className="image-fluid w-60" />
          </Link>
        </div>

        <div className="m-auto shadow-lg w-auto lg:w-50 border py-8 px-6  rounded-md">
          <div className="text-center mb-4 p-4">
            <p className="font-bold text-3xl">Welcome!</p>
            <p className="font-bold text-xl">Please, Submit Your Details</p>
          </div>

          <form className="m-auto mt-6" onSubmit={handleSubmit}>
            <label
              for="file-upload"
              className="mb-3 text-center block w-40 mx-auto"
            >
              <img
                src={profileImage}
                alt=""
                className="w-28 h-28 border rounded-full m-auto avatar"
              />
              <input
                type="file"
                id="file-upload"
                className="text-sm mx-auto mt-2 mb-3"
                onChange={uploadProfileImage}
              />
            </label>

            <div className="">
              <label for="name" className="text-start text-gray-900">
                Name *
              </label>
              <div className="md:flex items-center gap-3 mb-3">
                <input
                  onChange={handleChange}
                  type="text"
                  className="mb-3 py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                  id="name"
                  placeholder="Firstname"
                />
              {error.lastname && <span className="text-red-900 text-sm">{error.lastname}</span>}

                <input
                  onChange={handleChange}
                  type="text"
                  className="mb-3 py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                  id="name"
                  placeholder="Lastname"
                />
              </div>
              {error.firstname && <span className="text-red-900 text-sm">{error.firstname}</span>}


              <div className="">
                <label for="email" className="text-gray-900">
                  Email *
                </label>
                <input
                  onChange={handleChange}
                  type="email"
                  className="py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                  placeholder="johndoe@yahoo.com"
                />
              </div>
              {error.firstname && <span className="text-red-900 text-sm mb-3">{error.firstname}</span>} <br />


              <label for="mobile1" className="text-start mb-4 text-gray-900">
                Mobile *
              </label>
              <div className="md:flex items-center gap-3 mb-3">
                <input
                  onChange={handleChange}
                  type="tel"
                  className="mb-3 py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                  id="mobile1"
                  placeholder="Mobile1"
                />
                <input
                  onChange={handleChange}
                  type="tel"
                  className="mb-3 py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                  id="mobile2"
                  placeholder="Mobile2"
                />
              </div>

              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="mb-3">
                  <label for="phone" className="text-start mb-2 text-gray-900">
                    Sex *
                  </label>{" "}
                  <br />
                  <select
                    value={data.sex}
                    onChange={handleChange}
                    className=" p-1 rounded border border-gray-400 md:w-52 focus:outline-none focus:shadow-outline"
                  >
                    <option value="">Please select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Prefer not say">Prefer not say</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label for="phone" className="text-start mb-2 text-gray-900">
                    Marital status *
                  </label>{" "}
                  <br />
                  <select
                    value={data.maritalStatus}
                    onChange={handleChange}
                    className=" p-1 rounded border border-gray-400 md:w-96 focus:outline-none focus:shadow-outline"
                  >
                    <option value=''>Please select</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                  </select>
                </div>
              </div>

              <div className="mb-3 md:flex items-center gap-3">
                <div className="w-full mb-3">
                  <label for="phone" className="text-start mb-2 text-gray-900">
                    University *
                  </label>{" "}
                  <br />
                    <input
                    onChange={handleChange}
                    type="tel"
                    className="mb-3 py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                    id="name"
                    placeholder="University"
                  />
                </div>

                <div className="w-full mb-3">
                  <label for="phone" className="text-start mb-2 text-gray-900">
                    Position *
                  </label>{" "}
                  <br />
                  <input
                    onChange={handleChange}
                    type="text"
                    name="position"
                    id="position"
                    placeholder="Position"
                    className="mb-3 py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                  />
                </div>
              </div>

              <div className="mb-3 md:flex items-center gap-3">
                <div className="w-full mb-3">
                  <label for="phone" className="text-start mb-2 text-gray-900">
                    Employment Status *
                  </label>{" "}
                  <br />
                  <select
                    value={data.employmentStatus}
                    onChange={handleChange}
                    className="p-1 rounded border border-gray-400 w-full focus:outline-none focus:shadow-outline"
                  >
                    <option value="">Please select</option>
                    <option value="Student">Student</option>
                    <option value="Employed">Employed</option>
                    <option value="Unemployed">Unemployed</option>
                    <option value="Others">Others</option>
                  </select>
                </div>

                <div className="w-full mb-3">
                  <label for="phone" className="text-start mb-2 text-gray-900">
                    Employment Type *
                  </label>{" "}
                  <br />
                  <select
                    value={data.employmentType}
                    onChange={handleChange}
                    className="p-1 rounded border border-gray-400 w-full focus:outline-none focus:shadow-outline"
                  >
                    <option value="">Please select</option>
                    <option value="Student">Student</option>
                    <option value="Employed">Employed</option>
                    <option value="Unemployed">Unemployed</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label for="address" className="text-gray-900">
                  Address *
                </label>
                <input
                  onChange={handleChange}
                  type="email"
                  id="address"
                  className="py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline "
                  placeholder=""
                />
              </div>

              <div className="mb-3">
                <label for="details" className="text-gray-900">
                  Details *
                </label>
                <textarea
                  onChange={handleChange}
                  id="details"
                  rows={5}
                  className="py-1 px-2 w-full rounded border border-gray-400 focus:outline-none focus:shadow-outline"
                ></textarea>
              </div>

              <div>
              <label
              for="file-upload"
              className="block w-40"
            > signature *
            </label>
              <input
                type="file"
                id="file-upload"
                className="text-sm mx-auto mt-2 mb-3"
                onChange={uploadSignatureImage}
              />
              </div>

             

              <div className="mx-auto text-center w-48 bg-blue-900 p-2  rounded-3xl text-white font-bold mt-8">
                <input type="submit" value="Submit" />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EmploymentForm;








// import React, { useState } from 'react';
// import { NavLink } from 'react-router-dom';
// import { Createaccount, Login, Postproduct, Changeschool } from '../Modals/Guides';

// export const Useguide = () => {
//     const [selectedGuide, setSelectedGuide] = useState(null);

//     const openGuide = (selectedGuide) => {
//         setSelectedGuide(selectedGuide);
//     };

//     const closeGuide = () => {
//         setSelectedGuide(null);
//     };

//     // Render the selected guide based on the selectedGuide state
//     const renderSelectedGuide = () => {
//         switch (selectedGuide) {
//             case 'createaccount':
//                 return <Createaccount closeGuide={closeGuide} />;
//             case 'login':
//                 return <Login closeGuide={closeGuide} />;
//             case 'postproduct':
//                 return <Postproduct closeGuide={closeGuide} />;
//             case 'changeschool':
//                 return <Changeschool closeGuide={closeGuide} />;
//             default:
//                 return null;
//         }
//     };

//     return (
//         <div>
//             <div className="text-center flex flex-col gap-4 m-4  max-lg:m-2 max-lg:p-2">
//                 <h1 className='text-2xl'><strong>User Testing Guide</strong></h1>
//                 <div className="flex gap-4 justify-center items-center">
//                     <p>Click the link to start </p> <a className="text-blue-500 underline" href="https://campusify.net" target="_blank">https://campusify.net</a>
//                 </div>

//                 <div className="list-heading flex flex-col gap-4 justify-center items-center">
//                     <strong>Try any of these tasks below</strong>
//                     <div className="flex flex-col gap-3 w-[50%]">
//                         {/* List of steps with NavLink */}
//                         <NavLink onClick={() => { openGuide('createaccount') }}>Create account</NavLink>
//                         <NavLink onClick={() => { openGuide('login') }}>Login</NavLink>
//                         <NavLink onClick={() => { openGuide('postproduct') }}>Post a product</NavLink>
//                         <NavLink onClick={() => { openGuide('changeschool') }}>Change your school</NavLink>
//                     </div>
//                 </div>

//                 {/* Render the selected guide */}
//                 <div className='guidesvideos w-[40%] max-lg:hidden p-3 top-[35%] left-[50%]'>
//                     {renderSelectedGuide()}
//                 </div>
//                 <div className='guidesvideos hidden max-lg:block w-[100%] p-3 max-lg:top-[15%] left-[0]'>
//                     {renderSelectedGuide()}
//                 </div>
//             </div>
//         </div>
//     )
// }
