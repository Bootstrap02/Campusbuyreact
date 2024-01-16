import React, { useState } from "react";
import { MdCancel } from "react-icons/md";


export const Pricetips = ({closeTips})=> {
       return(   
        <div className="container bg-[#004] max-lg:text-[8px] text-white relative p-2 rounded-lg border-2">
        <div onClick={closeTips} className='top-[2%] left-[80%] max-lg:left-[10%] max-lg:top-[1]' style={{ position: 'absolute' }}>
            <MdCancel className='w-[1rem] h-[1rem] max-lg:w-[15px] max-lg:h-[15px]' />
        </div>
        <h1 className="text-center text-md mt-4">Please make sure your prices of products you post are cheap and affordable for Students. Remember that this is a student platform and if your prices are too high you may struggle to get attention.</h1>
    </div>
    

       )
    }
export const Purchasetips = ({closeTips})=> {
       return(   
           <div className=" container bg-[#004] max-lg:text-[8px]  text-white relative p-2 rounded-lg border-2">
    <div onClick={closeTips} className='top-[5%] left-[90%] max-lg:left-[10%] max-lg:top-[1]' style={{ position: 'absolute' }}>
        <MdCancel className='w-12 h-12 max-lg:w-[15px] max-lg:h-[15px] ' />
    </div>
      <h1 className="text-center text-md mt-4">Please make sure you meet the seller of a product face to face and you see the product you are buying before exchanging money. We do not monitor or control trade and so cannot be liable for any fraud or illicit transaction in line with our Trade policy.</h1>
</div>

       )
    }

export const Bulkgoodstips = ({closeTips})=> {
       return(   
           <div className=" container bg-[#004] max-lg:text-[8px]  text-white relative p-2 rounded-lg border-2">
    <div onClick={closeTips} className='top-[5%] left-[90%] max-lg:left-[10%] max-lg:top-[1]' style={{ position: 'absolute' }}>
        <MdCancel className='w-12 h-12 max-lg:w-[15px] max-lg:h-[15px] ' />
    </div>
      <h1 className="text-center text-md mt-4">When posting bulk properties, please try as much as possible to upload th images of every item. put the items together and take pictures of them to give clear message to buyers.</h1>
</div>

       )
    }
// export const Servicestips = ()=> {
//        return(   
//            <div className=" container bg-[#004]  text-white relative p-2 rounded-lg border-2">
//     <div className='' style={{  position: 'absolute', top: '5', left: '90%' }}
// ><MdCancel/></div>
//       <h1 className="text-center text-md mt-4">If you have a service you render, you are welcome on our platform. Upload your service promo and description and we put it out there for you.</h1>
// </div>

//        )
//     }


