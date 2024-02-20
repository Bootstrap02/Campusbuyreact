import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Createaccount, Login, Postproduct, Changeschool } from '../Modals/Guides';

export const Useguide = () => {
    const [selectedGuide, setSelectedGuide] = useState(null);

    const openGuide = (selectedGuide) => {
        setSelectedGuide(selectedGuide);
    };

    const closeGuide = () => {
        setSelectedGuide(null);
    };

    // Render the selected guide based on the selectedGuide state
    const renderSelectedGuide = () => {
        switch (selectedGuide) {
            case 'createaccount':
                return <Createaccount closeGuide={closeGuide} />;
            case 'login':
                return <Login closeGuide={closeGuide} />;
            case 'postproduct':
                return <Postproduct closeGuide={closeGuide} />;
            case 'changeschool':
                return <Changeschool closeGuide={closeGuide} />;
            default:
                return null;
        }
    };

    return (
        <div>
            <div className="text-center flex flex-col gap-4 m-4 p-4 max-lg:m-2 max-lg:p-2">
                <h1 className='text-2xl'><strong>User Testing Guide</strong></h1>
                <div className="flex gap-4 justify-center items-center">
                    <p>Click the link to start </p> <a className="text-blue-500 underline" href="https://campusify.net" target="_blank">https://campusify.net</a>
                </div>

                <div className="list-heading flex flex-col gap-4 justify-center items-center">
                    <strong>Try any of these tasks below</strong>
                    <div className="flex flex-col gap-3 w-[50%]">
                        {/* List of steps with NavLink */}
                        <NavLink onClick={() => { openGuide('createaccount') }}>Create account</NavLink>
                        <NavLink onClick={() => { openGuide('login') }}>Login</NavLink>
                        <NavLink onClick={() => { openGuide('postproduct') }}>Post a product</NavLink>
                        <NavLink onClick={() => { openGuide('postproduct') }}>Post a product</NavLink>
                        <NavLink onClick={() => { openGuide('changeschool') }}>Change your school</NavLink>
                    </div>
                </div>

                {/* Render the selected guide */}
                <div className='guidesvideos w-[40%] max-lg:hidden p-3 top-[35%] left-[60%]'>
                    {renderSelectedGuide()}
                </div>
                <div className='guidesvideos hidden max-lg:block w-[100%] p-3'>
                    {renderSelectedGuide()}
                </div>
            </div>
        </div>
    )
}
