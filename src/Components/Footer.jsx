import React from 'react'
import { FaGithubSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaSquareGooglePlus } from "react-icons/fa6";
import { FaCcApplePay } from "react-icons/fa";
import { FaCcMastercard } from "react-icons/fa";
import { FaCcPaypal } from "react-icons/fa";
import { FaCcVisa } from "react-icons/fa6";
import LatestOffer from './LatestOffer';

const Footer = () => {
  return (
    <div className='bg-[#0000001A] pt-15 pb-10 mt-30 relative '>
<div className="container">


    <div className='flex justify-between  items-center pb-12.5 border-b border-[#0000001A]  '>

      <div>
        <h1 className='text-[27px] leading-[100%] font-bold'>SHOP.CO</h1>
         <p className='text-[14px] text-[#00000099] leading-6 w-62 mt-6'>We have clothes that suits your style and which you’re proud to wear. From women to men.</p>
          <div className='flex items-center gap-3 mt-8.75 text-2xl'>
            <FaFacebook />
              <FaTwitter />
             <FaInstagram />
             <FaGithubSquare />

          </div>
      
      </div>

      <div>
       <h1 className='text-lg leading-4.5 font-normal text-black uppercase '>Company  </h1>
       <ul className='text-[16px] space-y-6 font-normal leading-4.5 mt-6 text-[#00000099] '>
           <li>About          </li>
            <li>Features</li>
            <li>Works</li>
            <li>Career</li>
            
       </ul>
      </div>

      <div>
             <h1 className='text-lg leading-4.5 font-normal text-black uppercase'>Help  </h1>
       <ul className='text-[16px] space-y-6 font-normal leading-4.5 mt-6 text-[#00000099] '>
           <li>Customer Support         </li>
            <li>Delivery Details</li>
            <li>Terms & Conditions</li>
            <li>Customer Support</li>
       </ul>
      </div>

      <div>
             <h1 className='text-lg leading-4.5 font-normal text-black '>FAQ  </h1>
       <ul className='text-[16px] space-y-6 font-normal leading-4.5 mt-6 text-[#00000099] '>
           <li>Account         </li>
            <li>Manage Deliveries</li>
            <li>Orders</li>
            <li>Payments</li>
            
       </ul>
      </div>


           <div>
             <h1 className='text-lg leading-4.5 font-normal text-black '>Resources  </h1>
       <ul className='text-[16px] space-y-6 font-normal leading-4.5 mt-6 text-[#00000099] '>
           <li>Free eBooks         </li>
            <li>Development Tutorial</li>
            <li>How to - Blog</li>
            <li>Youtube Playlist</li>
            
       </ul>
      </div>

    

    </div>
       
       <div className='flex justify-between items-center mt-6'>

      <h1 className='text-[14px] leading-4.5 font-normal '>Shop.co © 2000-2023, All Rights Reserved</h1>

      <div  className='flex gap-3 items-center text-[42px]'>
      <FaCcVisa className='' />
      <FaCcPaypal />
       <FaCcMastercard />
       <FaCcApplePay />
       <FaSquareGooglePlus />

       </div>

       
     <div className=' absolute -top-45 left-[18%]'>
      <LatestOffer/>
     </div>

      </div>





</div>
    </div>
  )
}

export default Footer
