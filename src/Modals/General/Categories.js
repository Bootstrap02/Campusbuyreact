import React from "react";
import { MdCancel } from "react-icons/md";
import { Categories } from "../../Constants/Universities";

export const Categoriesmodal = ({ closeModal }) => {
    return (
        <div className="w-[100%] flex pb-2 flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px]  relative rounded-lg border-2 border-black">
            <div className='w-[100%] rounded-lg text-center text-xl text-black text-bold bg-[#FEBD69] p-[1rem]'>
                <MdCancel onClick={closeModal} className='w-[25px] h-[25px] ml-[97%]' />
            </div>
            <div className='flex flex-wrap gap-[1rem] justify-center items-start'>
                {Categories.map((category, categoryIndex) => (
                    <div key={categoryIndex} className='flex flex-col justify-center items-start text-[#FEBD69]'>
                        <strong className='text-[15px] my-2'>{category.name}</strong>
                        {category.items.map((subcategory, subcategoryIndex) => (
                            <div key={subcategoryIndex} className='flex flex-col gap-2 justify-center items-center text-black'>
                                <p className='text-[12px]'>{subcategory}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};
