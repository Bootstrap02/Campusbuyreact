import React from "react";
import { MdCancel } from "react-icons/md";
import success from '../../assets/success.png'
import failed from '../../assets/failed.png'


export const Accountdeleteverifcation = ({closeModal})=> {
    return(   
     <div className=" w-[40%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
     <div  className='w-[100%] rounded-lg text-center text-xl text-black text-bold bg-[#FEBD69] p-[1rem]' >    
     <MdCancel onClick={closeModal}  className='w-[25px] h-[25px] ml-[97%]' />
     </div>
     <div className='flex flex-col justify-center items-center'>
     <strong className=" text-md mb-2 text-[#8B0000] text-bold">Are you sure you want to delete your account?.</strong>
     <div className='flex justify-between p-4 my-2 '>
        <button className='p-2 rounded-sm bg-[#379B07] text-white'>Yes</button>
        <button className='p-2 rounded-sm border border-[#8B0000] text-[#8B0000]'>No</button>
        </div>
     </div>
 </div>
    )
 }

 export const Accountdeleted = ({closeModal})=> {
    return(   
     <div className=" w-[40%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
     <div  className='w-[100%] rounded-lg text-center text-xl text-black text-bold bg-[#FEBD69] p-[1rem]' >    
     <MdCancel onClick={closeModal}  className='w-[25px] h-[25px] ml-[97%]' />
     </div>
     <div className='flex flex-col justify-center items-center'>
     <strong className=" text-md mb-2 text-[#379B07] text-bold">Account successfully deleted.</strong>
     </div>
 </div>
    )
 }

 export const Accountnotdeleted = ({closeModal})=> {
    return(   
     <div className=" w-[40%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
     <div  className='w-[100%] rounded-lg text-center text-xl text-black text-bold bg-[#FEBD69] p-[1rem]' >    
     <MdCancel onClick={closeModal}  className='w-[25px] h-[25px] ml-[97%]' />
     </div>
     <div className='flex flex-col justify-center items-center'>
     <strong className=" text-md mb-2 text-[#8B0000] text-bold">Account not deleted! Please try again.</strong>
     </div>
 </div>
    )
 }

export const Accountupdateverifcation = ({closeModal})=> {
    return(   
     <div className=" w-[40%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
     <div  className='w-[100%] rounded-lg text-center text-xl text-black text-bold bg-[#FEBD69] p-[1rem]' >    
     <MdCancel onClick={closeModal}  className='w-[25px] h-[25px] ml-[97%]' />
     </div>
     <div className='flex flex-col justify-center items-center'>
     <strong className=" text-md mb-2 text-[#8B0000] text-bold">Are you sure you want to save these changes to your account?.</strong>
     <div className='flex justify-between p-4 my-2 '>
        <button className='p-2 rounded-sm bg-[#379B07] text-white'>Yes</button>
        <button className='p-2 rounded-sm border border-[#8B0000] text-[#8B0000]'>No</button>
        </div>
     </div>
 </div>
    )
 }

 export const Accountupdated = ({closeModal})=> {
    return(   
     <div className=" w-[40%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
     <div  className='w-[100%] rounded-lg text-center text-xl text-black text-bold bg-[#FEBD69] p-[1rem]' >    
     <MdCancel onClick={closeModal}  className='w-[25px] h-[25px] ml-[97%]' />
     </div>
     <div className='flex flex-col justify-center items-center'>
     <strong className=" text-md mb-2 text-[#379B07] text-bold">Account successfully updated.</strong>
     </div>
 </div>
    )
 }

 export const Accountnotupdated = ({closeModal})=> {
    return(   
     <div className=" w-[40%] flex flex-col justify-center items-center gap-2 bg-white max-lg:text-[5px] text-white relative rounded-lg border-2 border-black">
     <div  className='w-[100%] rounded-lg text-center text-xl text-black text-bold bg-[#FEBD69] p-[1rem]' >    
     <MdCancel onClick={closeModal}  className='w-[25px] h-[25px] ml-[97%]' />
     </div>
     <div className='flex flex-col justify-center items-center'>
     <strong className=" text-md mb-2 text-[#8B0000] text-bold">Account not updated! Please try again.</strong>
     </div>
 </div>
    )
 }