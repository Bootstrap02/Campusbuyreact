import React from "react";
import { MdCancel } from "react-icons/md";


export const Pricetips = ({closeTips})=> {
       return(   
        <div className=" bg-black max-lg:text-[5px] text-white relative p-1 rounded-lg border-2 border-[#FEBD69]">
        <div onClick={closeTips} className='top-[2%] left-[93%] max-lg:left-[10%] max-lg:top-[1]' style={{ position: 'absolute' }}>
            <MdCancel className='w-[15px] h-[12px] max-lg:w-[15px] max-lg:h-[15px]' />
        </div>
        <h1 className="text-center text-[10px] mt-4">Please make sure your prices of products you post are cheap and affordable for Students. Remember that this is a student platform and if your prices are too high you may struggle to get attention.</h1>
    </div>
    

       )
    }
export const Purchasetips = ({closeTips})=> {
       return(   
           <div className="  bg-black max-lg:text-[5px]  text-white relative p-1 rounded-lg border-2 border-[#FEBD69]">
    <div onClick={closeTips} className='top-[5%] left-[93%] max-lg:left-[10%] max-lg:top-[1]' style={{ position: 'absolute' }}>
        <MdCancel className='w-[15px] h-[15px] ' />
    </div>
      <h1 className="text-center text-[10px] mt-4">Please make sure you meet the seller of a product face to face and you see the product you are buying before exchanging money. We do not monitor or control trade and so cannot be liable for any fraud or illicit transaction in line with our Trade policy.</h1>
</div>

       )
    }

export const Bulkgoodstips = ({closeTips})=> {
       return(   
           <div className="  bg-black max-lg:text-[5px]  text-white relative p-1 rounded-lg border-2 border-[#FEBD69]">
    <div onClick={closeTips} className='top-[5%] left-[93%] max-lg:left-[10%] max-lg:top-[1]' style={{ position: 'absolute' }}>
        <MdCancel className='w-[15px] h-[15px] max-lg:w-[15px] max-lg:h-[15px] ' />
    </div>
      <h1 className="text-center text-[10px] mt-4">When posting bulk properties, please try as much as possible to upload th images of every item. put the items together and take pictures of them to give clear message to buyers.</h1>
</div>

       )
    }
// export const Servicestips = ()=> {
//        return(   
//            <div className=" container bg-black  text-white relative p-1 rounded-lg border-2 border-[#FEBD69]">
//     <div className='' style={{  position: 'absolute', top: '5', left: '93%' }}
// ><MdCancel/></div>
//       <h1 className="text-center text-[10px] mt-4">If you have a service you render, you are welcome on our platform. Upload your service promo and description and we put it out there for you.</h1>
// </div>

//        )
//     }


