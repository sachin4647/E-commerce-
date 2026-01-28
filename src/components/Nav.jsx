// import React from 'react'
// import i1 from '../assets/logo.png'
// import { AiOutlineLogin } from "react-icons/ai";
// import { LiaOpencart } from "react-icons/lia";
// import { GrCafeteria } from "react-icons/gr";
// import { MdSoupKitchen,MdAddHomeWork } from "react-icons/md";
// import { GiFruitBowl } from "react-icons/gi";
// import { BsCartCheckFill } from "react-icons/bs";
// import Login from './Login.jsx'
// import { useNavigate } from 'react-router-dom'

// function Nav() {
//   const navigate = useNavigate();
//   const a=[
//     {
//       st:<LiaOpencart size={25}/>,
//       name:'All'
//     },
//     {
//       st:<GrCafeteria size={25}/>,
//       name:'Cafe'
//     },
//     {
//       st:<MdSoupKitchen size={25}/>,
//       name:'Vegetables'
//     },
//     {
//       st:<GiFruitBowl size={25}/>,
//       name:'Fruits'
//     },
//     {
//       st:<MdAddHomeWork size={25}/>,
//       name:'Home'
//     }
//   ]
//   return (
//     <>
//         <div className='h-45 gap-2 bg-gray-100 flex p-2 flex-col shadow-2xl '>
//           <div className=' h-25 flex p-2 gap-3 justify-between items-center '>
//             <div className='h-20 w-30'><img src={i1} className='shadow-2xl object-cover rounded-b-full rounded-r-full h-20 w-30' alt="" /></div>
//             <input type='text' placeholder='search...' className='h-15 bg-stone-200 hover:bg-stone-300 shadow-2xl w-250 rounded-2xl justify-center p-5 hover:transition-all hover:scale-105 duration-300 ease-out '></input>
//             <button className='h-15 w-20 bg-stone-200 hover:bg-stone-300 shadow-2xl rounded-full cursor-pointer hover:scale-105 hover:transition-all flex flex-col justify-center items-center duration-300 ease-out hover:font-bold' onClick={() => navigate("/login")}><AiOutlineLogin size={25} />Login</button>
//             <button className='h-15 w-20 bg-stone-200 hover:bg-stone-300 shadow-2xl duration-300 ease-out rounded-full cursor-pointer hover:scale-105 flex flex-col justify-center items-center hover:transition-all hover:font-bold'><BsCartCheckFill size={25}/>Cart</button>
//           </div>
//           <div className='flex gap-5 ml-5'>
//             {
//               a.map(e=>{
//                 return <button className='h-12 w-50 flex text-2xl gap-3 justify-center items-center  bg-stone-200 hover:bg-stone-300 rounded-4xl shadow-2xl hover:scale-105 hover:transition-all duration-300 ease-out '>{e.st}{e.name}</button>
//               })
//             }
//           </div>
//         </div>
//     </>
//   )
// }

// export default Nav



import React, { useState } from 'react'
import i1 from '../assets/logo.png'
import { AiOutlineLogin } from "react-icons/ai";
import { LiaOpencart } from "react-icons/lia";
import { GrCafeteria } from "react-icons/gr";
import { MdSoupKitchen,MdAddHomeWork } from "react-icons/md";
import { GiFruitBowl } from "react-icons/gi";
import { BsCartCheckFill } from "react-icons/bs";
import { HiMenu, HiX } from "react-icons/hi";
import { useNavigate } from 'react-router-dom'

function Nav() {

  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)

  const a=[
    { st:<LiaOpencart size={20}/>, name:'All' },
    { st:<GrCafeteria size={20}/>, name:'Cafe' },
    { st:<MdSoupKitchen size={20}/>, name:'Vegetables' },
    { st:<GiFruitBowl size={20}/>, name:'Fruits' },
    { st:<MdAddHomeWork size={20}/>, name:'Home' }
  ]

  return (
    <>
      <div className='bg-gray-100 p-3 shadow-2xl'>
        <div className='flex items-center gap-3'>
          <img src={i1}className='h-12 w-20 object-cover rounded-b-full shadow-xl'alt="logo"/>
          <input type='text' placeholder='Search...'className='flex-1 h-10 hover:bg-stone-200 duratioon-300  rounded-xl px-4 shadow-md'/>
          <div className='md:hidden text-3xl cursor-pointer'onClick={() => setMenu(!menu)}>
            {menu ? <HiX/> : <HiMenu/>}
          </div>
          <div className='hidden md:flex gap-3'>
            <button onClick={() => navigate("/login")}className='h-10 w-20 hover:bg-green-500 hover:text-white hover:font-bold rounded-full shadow-xl flex flex-col items-center hover:scale-115 duration-300 ease-in'><AiOutlineLogin size={18}/>Login</button>
            <button className='h-10 w-20 hover:bg-green-500 hover:text-white hover:font-bold rounded-full shadow-xl flex flex-col  items-center hover:scale-115 duration-300 ease-in'><BsCartCheckFill size={16}/>Cart</button>
          </div>
        </div>
        {menu && (
          <div className='md:hidden mt-4 flex flex-col gap-4 bg-white p-4 rounded-xl shadow-xl'>
            {a.map((e,index)=>(
              <button key={index}className='flex gap-2 items-center bg-stone-200 p-3 rounded-full'>{e.st}{e.name}</button>
            ))}
            <div className='flex gap-3 justify-center'>
              <button onClick={() => navigate("/login")}className='bg-stone-200 px-5 py-2 rounded-full '>Login</button>
              <button className='bg-stone-200 px-5 py-2 rounded-full'>Cart</button>
            </div>
          </div>
        )}
        <div className='hidden md:flex gap-3 mt-4'>
          {a.map((e,index)=>(
            <button key={index} className='h-10 px-6 flex gap-2 items-center hover:bg-green-500 hover:text-white hover:font-bold rounded-full shadow-xl hover:scale-115 duration-300 ease-in'>{e.st}{e.name}</button>
          ))}
        </div>
      </div>
    </>
  )
}

export default Nav
