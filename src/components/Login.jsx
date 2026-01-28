// import React, { useState } from 'react'
// import logo from '../assets/logo.png'
// import sl from '../assets/sl6.png'
// import { useNavigate } from 'react-router-dom'
// function Login() {
    
//     const navigate = useNavigate();
//   const [slide, setSlide] = useState(false);
//   return (
//     <>
//         <div className='h-screen w-full  flex items-start transform transition-transform duration-700 ease-in-out ${slide ? "-translate-x-full" : "translate-x-full"}`}'>
//             <div className='relative w-1/2 h-full flex flex-col rounded-4xl'>
//                 <img src={sl} className='w-full h-full object-cover rounded-r-4xl'/>
//             </div>
//             <div className='w-180 h-full bg-[#f5f5f5] flex flex-col p-20 justify-between items-centers rounded-l-4xl'>
//                 <h1 className='ml-25'><img src={logo} className='h-40 w-60 object-cover' alt="" /></h1>
//                 <div className='flex flex-col w-full '>
//                     <div className='w-full flex flex-col '>
//                         <input type="email" placeholder='Email' className='w-full py-2 my-2 text-black border-b bg-transparent border-black outline-none focus:outline-none ' />
//                         <input type="password" placeholder='Password' className='w-full py-2 my-2 text-black border-b bg-transparent border-black outline-none focus:outline-none' />
//                         <div className='w-full flex items-center justify-around'>
//                             <div className='flex w-full items-center'>
//                                 <input type="checkbox" className='w-4 h-4 mr-2'/>
//                                 <p className='text-sm'>Show password</p>
//                             </div>
//                             <p className='text-sm font-medium whitespace-nowrap cursor-pointer underline underline-offset-2'>Fortgot password</p>
//                         </div>
//                     </div>
//                     <div className='w-full flex flex-col my-4 gap-3'>
//                         <button className='w-full bg-[#060606] cursor-pointer  rounded-md p-4 text-center flex items-center justify-center text-white'>Login</button>
//                         <button className='w-full bg-[#f5f5f5] cursor-pointer border-2 rounded-md p-4 text-center flex items-center justify-center  text-black' onClick={() => navigate("/login/sign")}>Register</button>
//                     </div>
//                 </div>
//                 <div>
//                     <h1>Don't have an account? <span className='font-semibold underline underline-offset-2 cursor-pointer' onClick={() => {
//           setSlide(true);
//           setTimeout(() => navigate("/login/sign"), 600);
//         }}>Sign up for free</span></h1>
//                 </div>

//             </div>
//         </div>
//     </>
//   )
// }

// export default Login



// import React, { useState, useEffect } from 'react'
// import logo from '../assets/logo.png'
// import sl from '../assets/sl6.png'
// import { useNavigate } from 'react-router-dom'

// function Login() {

//   const navigate = useNavigate()
//   const [slide, setSlide] = useState(false)

//   // Trigger animation on mount
//   useEffect(() => {
//     setSlide(true)
//   }, [])

//   return (
//     <>
//       <div
//         className={`h-screen w-full flex transition-transform duration-700 ease-in-out 
//         ${slide ? "translate-x-0" : "-translate-x-full"}`}
//       >
//         <div className='hidden md:flex w-1/2 h-full'>
//           <img src={sl} className='w-full h-full object-cover rounded-r-3xl' alt="banner"/>
//         </div>

//         <div className='w-full md:w-1/2 h-full bg-[#f5f5f5] flex flex-col justify-center items-center px-6 md:px-20'>
//           <img src={logo} className='h-24 w-40 object-cover mb-6' alt="logo"/>

//           <div className='w-full max-w-md'>
//             <input type="email" placeholder='Email'
//               className='w-full py-2 my-3 border-b bg-transparent outline-none'/>
//             <input type="password" placeholder='Password'
//               className='w-full py-2 my-3 border-b bg-transparent outline-none'/>

//             <div className='flex justify-between text-sm mt-2'>
//               <label className='flex items-center gap-2'>
//                 <input type="checkbox" />
//                 Show password
//               </label>
//               <span className='cursor-pointer underline'>
//                 Forgot password?
//               </span>
//             </div>

//             <div className='flex flex-col gap-3 mt-6'>
//               <button className='w-full bg-black text-white py-3 rounded-md'>
//                 Login
//               </button>
//               <button
//                 onClick={() => navigate("/login/sign")}
//                 className='w-full border-2 py-3 rounded-md'>
//                 Register
//               </button>
//             </div>
//           </div>

//           <p className='mt-6 text-sm'>
//             Don't have an account?
//             <span
//               className='ml-1 font-semibold underline cursor-pointer'
//               onClick={() => navigate("/login/sign")}
//             >
//               Sign up for free
//             </span>
//           </p>

//           <button
//             onClick={() => navigate("/")}
//             className='p-2 font-bold shadow-2xl hover:border-2'>
//             back
//           </button>
//         </div>
//       </div>
//     </>
//   )
// }

// export default Login



import React, { useState, useEffect } from 'react'
import logo from '../assets/logo.png'
import sl from '../assets/login_img.png'
import { useNavigate } from 'react-router-dom'

function Login() {

  const navigate = useNavigate()
  const [slide, setSlide] = useState(false)
  const [exit, setExit] = useState(false)

  useEffect(() => {
    setSlide(true)
  }, [])
  

  return (
    <div
      className={`h-screen w-full relative overflow-hidden flex transition-transform duration-700 ease-in-out
      ${exit ? "-translate-x-full" : slide ? "translate-x-0" : "-translate-x-full"}`}
    >

      <div className="absolute inset-0 md:hidden">
        <img src={sl} className="w-full h-full object-cover brightness-110" alt="bg" />
      </div>

      <div className="hidden md:flex w-1/2 h-full relative z-10">
        <img src={sl} className="w-full h-full object-cover rounded-r-3xl" alt="banner"/>
      </div>

      <div className="w-full md:w-1/2 h-full flex justify-center items-center px-6 md:px-20 relative z-10">
        <div className="w-full max-w-md rounded-3xl p-6 bg-white/30 backdrop-blur-xl shadow-2xl border border-white/40">

          <img src={logo} className="h-20 w-36 object-cover mx-auto mb-6" alt="logo"/>

          <input type="email" placeholder="Email" className="w-full py-2 my-3 border-b border-black/30 bg-transparent outline-none text-black placeholder-gray-600" />
          <input type="password" placeholder="Password" className="w-full py-2 my-3 border-b border-black/30 bg-transparent outline-none text-black placeholder-gray-600" />

          <div className="flex justify-between text-sm mt-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" /> Show password
            </label>
            <span className="cursor-pointer underline">Forgot password?</span>
          </div>

          <div className="flex flex-col gap-3 mt-6">
            <button className="w-full bg-black text-white py-3 rounded-md">Login</button>

            <button
              onClick={() => {
                setExit(true)
                setTimeout(() => navigate("/login/sign"), 700)
              }}
              className="w-full border-2 py-3 rounded-md"
            >
              Register
            </button>
          </div>

          <p className="mt-6 text-sm text-center">
            Don't have an account?
            <span
              onClick={() => {
                setExit(true)
                setTimeout(() => navigate("/login/sign"), 700)
              }}
              className="ml-1 font-semibold underline cursor-pointer"
            >
              Sign up for free
            </span>
          </p>

          <button onClick={() => navigate("/")} className="mt-4 block mx-auto p-2 font-bold">
            back
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
