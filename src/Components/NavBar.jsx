import React, { useState } from 'react'
import { IoSearchSharp } from "react-icons/io5";
import { IoCart } from "react-icons/io5";
import { IoIosContact } from "react-icons/io";
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';


const NavBar = () => {


   const selector = useSelector(state=>state.product.cart)
      
      const alldata = useSelector(state=>state.product.value)
     

   const navigate = useNavigate()

         const [search,setsearch]=useState('')

          const [inputdata,setinputdata]=useState([])
         
         const handalechange = (e)=>{
           const value = e.target.value ;
            setsearch(value)

           
            if (value == '') {

              setinputdata([])
            }else{
                const Allapidata = alldata.filter((item)=> item.title.toLowerCase().includes(value.toLowerCase()))
            setinputdata(Allapidata)
            }

           
          
         }
         

  return (
    <div className='py-6 bg-white'>
           <div className="container">

               <div className='flex items-center  justify-between'>

                  <h1 className='text-[34px] font-semibold leading-[100%] text-black  [text-box-edge:cap_alphabetic]  tracking-[-1.5px]'>SHOP.CO</h1>
                      <ul className='text-[16px] font-normal text-black  font-satoshi gap-9 flex items-center'>
                        <li>Shop</li>
                        <li>On Sale</li>
                        <li className=' cursor-pointer' onClick={()=>navigate('/newarrivales')} >New Arrivals</li>
                        <li>Brands</li>
                      </ul>
                      <div className=' relative cursor-pointer '>
                      <input type="text" placeholder='search your products' onChange={handalechange} className=' cursor-pointer py-4 px-13 outline-none bg-[#F0F0F0] rounded-[62px]' />
                      <div className='flex gap-3 items-center absolute top-5.5 left-6 outline-none focus:outline-none border-none focus:border-none'>
                        <IoSearchSharp className='text-[#00000066] text-[16px] ' />
                      </div>
                      </div>

                      <div className='flex gap-6 text-2xl relative'>
                        <div onClick={()=>navigate('/cartdettels')}  >
                           <IoCart  className=' relative' />
                        <div className=' -mt-7 absolute size-4 rounded-full flex items-center justify-center text-xs text-white bg-red-400'>
                          {selector.length}

                        </div>
                        </div>
                        
                          <ul className='w-100  py-2 px-4  right-35  text-black top-13 absolute'>
                              {
                          inputdata.map((item)=>{
                            return <li key={item.id} onClick={()=>{  navigate(`/productdettels/${item.id} `)
                            
                            setinputdata([])
                            setsearch('')
                          
                          }} 
                            className=' bg-[#F0F0F0] border flex  py-2 px-4 gap-4 items-center'>
                              
                            
                               <img className='w-12.5 h-12.5' src={item.thumbnail} alt="" />

                              {item.title.slice(0,12)}
                            </li>
                          })
                        }
                          </ul>
                     
                       
                        <IoIosContact />

                      </div>

               </div>

           </div>
    </div>
  )
}

export default NavBar
