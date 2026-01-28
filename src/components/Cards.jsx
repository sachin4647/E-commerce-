// import React from 'react'
// import { BsCart2 } from "react-icons/bs";
// import { FaRupeeSign } from "react-icons/fa";
// function Cards() {
//   return (
//     <>
//         <div >
//             <div className='h-110 w-90 rounded-4xl shadow-2xl hover:shadow-xl/30 hover:transition-all hover:scale-110'>
//                 <div className='flex flex-col gap-2 justify-center items-center p-5'>
//                     <div className='overflow-hidden rounded-3xl'><img className='h-50 rounded-3xl w-65 object-cover hover:scale-150 hover:transition-all' src="https://plus.unsplash.com/premium_photo-1675798983878-604c09f6d154?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" /></div>
//                     <div className='flex gap-5 flex-col  w-75 justify-center items-center'>
//                         <h1 className='text-4xl font-bold'>Tomato</h1>
//                         <h1 className='font-bold text-4xl flex'><FaRupeeSign size={40}/>20.00(per kg)</h1>
//                         <div className='flex'>
//                             <button className='h-12 rounded-4xl text-3xl font-bold hover:scale-105 hover:transition-all hover:bg-gray-300 w-50 shadow-2xl'>Buy</button>
//                             <button className='h-12 w-10 flex justify-center items-center bg-amber-100 ml-2 font-bold rounded-3xl hover:scale-110 hover:transition-all'><BsCart2 size={25}/></button>
//                         </div>

//                     </div>
//                 </div>
//             </div>
//         </div>
//     </>
//   )
// }

// export default Cards

import React from 'react'
import { BsCart2 } from "react-icons/bs"
import { FaRupeeSign } from "react-icons/fa"

function Cards() {
  return (
    <>
      
        <div className="flex justify-center">
        <div className="w-[90%] sm:w-72 md:w-80 lg:w-90 hover:bg-blue-100 ease-in rounded-4xl shadow-2xl transition-transform duration-300 hover:shadow-xl/30 md:hover:scale-110">
          <div className="flex flex-col gap-3 items-center p-4 sm:p-5">
            <div className="overflow-hidden rounded-3xl w-full">
              <img className="w-full h-40 sm:h-44 md:h-50 object-cover transition-transform duration-500 md:hover:scale-125" src="https://plus.unsplash.com/premium_photo-1675798983878-604c09f6d154?q=80&w=687&auto=format&fit=crop" alt="Tomato" />
            </div>

            <div className="flex flex-col items-center gap-3 text-center">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Tomato</h1>
              <h1 className="flex items-center font-bold text-xl sm:text-2xl md:text-3xl">
                <FaRupeeSign className="mr-1" />20.00<span className="text-sm ml-1">(per kg)</span>
              </h1>

              <div className="flex items-center gap-3">
                {/* <button className="h-10 sm:h-11 px-6 rounded-4xl font-bold text-lg sm:text-xl hover:shadow-2xs duration-300 ease-in hover:bg-gray-300 cursor-pointer ">Buy</button> */}
                <button className="h-10 sm:h-11 px-6 rounded-4xl font-bold text-lg sm:text-xl bg-white/60 backdrop-blur-0 border border-blue-200 shadow transition-all duration-300 ease-in hover:bg-blue-400 hover:backdrop-blur-md hover:border-white/70 hover:shadow-lg cursor-pointer">Buy</button>
                <button className="h-10 sm:h-11 px-6 rounded-4xl font-bold text-lg sm:text-xl bg-white/60 backdrop-blur-0 border border-blue-200 shadow transition-all duration-300 ease-in hover:bg-blue-400 hover:backdrop-blur-md hover:border-white/70 hover:shadow-lg cursor-pointer"><BsCart2 size={22} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    
    </>
  )
}

export default Cards
