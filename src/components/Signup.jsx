// import React, { useEffect, useState } from 'react'
// import logo from '../assets/logo.png'
// import sl from '../assets/sl6.png'
// import { useNavigate } from 'react-router-dom'
// function Login() {
//     const navigate = useNavigate();
//   const [slide, setSlide] = useState(true);

//   useEffect(() => {
//     setTimeout(() => setSlide(false), 50);
//   }, []);
//   return (
//     <>
//         <div className={`h-screen w-full transform flex  transition-transform duration-700 ease-in-out
//       ${slide ? "translate-x-full" : "translate-x-0"}`}>
//             <div className='w-180 h-full bg-[#f5f5f5] flex flex-col p-20 justify-between items-centers rounded-l-4xl'>
//                 <h1 className='ml-25'><img src={logo} className='h-40 w-60 object-cover' alt="" /></h1>
//                 <div className='flex flex-col w-full '>
//                     <div className='w-full flex flex-col '>
//                         <input type="email" placeholder='Email' className='w-full py-2 my-2 text-black border-b bg-transparent border-black outline-none focus:outline-none ' />
//                         <input type="password" placeholder='Password' className='w-full py-2 my-2 text-black border-b bg-transparent border-black outline-none focus:outline-none' />
//                         <input type="password" placeholder='Confirm your Password' className='w-full py-2 my-2 text-black border-b bg-transparent border-black outline-none focus:outline-none' />
//                     </div>
//                     <div className='w-full flex flex-col my-4 gap-3'>
//                         <button className='w-full bg-[#060606] cursor-pointer  rounded-md p-4 text-center flex items-center justify-center text-white'>Register</button>
//                     </div>
//                 </div>
//                 <div>
//                     <h1>Do have an account? <span className='font-semibold underline underline-offset-2 cursor-pointer' onClick={() => {
//                     setSlide(true);
//                     setTimeout(() => navigate("/login"), 600);
//                     }}>Login</span></h1>
//                 </div>

//             </div>
//             <div className='relative w-1/2 h-full flex flex-col rounded-4xl'>
//                 <img src={sl} className='w-full h-full object-cover rounded-l-4xl'/>
//             </div>
//         </div>
//     </>
//   )
// }

// export default Login

// import React, { useEffect, useState } from 'react'
// import logo from '../assets/logo.png'
// import sl from '../assets/sl6.png'
// import { useNavigate } from 'react-router-dom'

// function Login() {

//   const navigate = useNavigate()
//   const [slide, setSlide] = useState(true)

//   useEffect(() => {
//     setTimeout(() => setSlide(false), 50)
//   }, [])

//   return (
//     <>
//       <div 
//         className={`h-screen w-full flex transition-transform 
//         duration-700 ease-in-out
//         ${slide ? "translate-x-full" : "translate-x-0"}`}>
//         <div 
//           className='w-full md:w-1/2 h-full bg-[#f5f5f5] 
//           flex flex-col justify-center items-center 
//           px-6 md:px-20'>

//           <img 
//             src={logo}
//             className='h-24 w-40 object-cover mb-6'
//             alt="logo"
//           />

//           <div className='w-full max-w-md'>

//             <input 
//               type="email"
//               placeholder='Email'
//               className='w-full py-2 my-3 border-b bg-transparent outline-none'
//             />

//             <input 
//               type="password"
//               placeholder='Password'
//               className='w-full py-2 my-3 border-b bg-transparent outline-none'
//             />

//             <input 
//               type="password"
//               placeholder='Confirm Password'
//               className='w-full py-2 my-3 border-b bg-transparent outline-none'
//             />

//             <button 
//               className='w-full bg-black text-white 
//               py-3 rounded-md mt-6'>
//               Register
//             </button>

//           </div>

//           <p className='mt-6 text-sm'>
//             Already have an account?
//             <span 
//               className='ml-1 font-semibold underline cursor-pointer'
//               onClick={() => {
//                 setSlide(true)
//                 setTimeout(() => navigate("/login"), 600)
//               }}>
//               Login
//             </span>
//           </p>
//           <button onClick={() => navigate("/")} className='p-2 rounded-2xl underline-offset-auto cursor-pointer font-bold shadow-2xl hover:border-2 hover:transition-all'>back</button>

//         </div>
//         <div className='hidden md:flex w-1/2 h-full'>
//           <img 
//             src={sl}
//             className='w-full h-full object-cover rounded-l-3xl'
//             alt="banner"
//           />
//         </div>
        

//       </div>
//     </>
//   )
// }

// export default Login

import React, { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import sl from '../assets/login_img.png'
import { useNavigate } from 'react-router-dom'

function Register() {

  const navigate = useNavigate()
  const [slide, setSlide] = useState(true)

  useEffect(() => {
    setTimeout(() => setSlide(false), 50)
  }, [])

  return (
    <div className={`h-screen w-full relative overflow-hidden flex transition-transform duration-700 ease-in-out ${slide ? "translate-x-full" : "translate-x-0"}`}>

      <div className="absolute inset-0 md:hidden">
        <img src={sl} className="w-full h-full object-cover brightness-125 contrast-110" alt="bg" />
      </div>

      <div className="w-full md:w-1/2 h-full flex justify-center items-center px-6 md:px-20 relative z-10">
        <div className="w-full max-w-md rounded-3xl p-6 bg-white/20 backdrop-blur-2xl shadow-2xl border border-white/50 md:bg-transparent md:backdrop-blur-0 md:shadow-none md:border-none">

          <img src={logo} className="h-20 w-36 object-cover mx-auto mb-6" alt="logo"/>

          <input type="email" placeholder="Email" className="w-full py-2 my-3 border-b border-black/30 bg-transparent outline-none text-black placeholder-gray-700" />
          <input type="password" placeholder="Password" className="w-full py-2 my-3 border-b border-black/30 bg-transparent outline-none text-black placeholder-gray-700" />
          <input type="password" placeholder="Confirm Password" className="w-full py-2 my-3 border-b border-black/30 bg-transparent outline-none text-black placeholder-gray-700" />

          <button className="w-full bg-black text-white py-3 rounded-md mt-6">Register</button>

          <p className="mt-6 text-sm text-center text-black">
            Already have an account?
            <span onClick={() => { setSlide(true); setTimeout(() => navigate("/login"), 600) }} className="ml-1 font-semibold underline cursor-pointer">
              Login
            </span>
          </p>

          <button onClick={() => navigate("/")} className="mt-4 block mx-auto p-2 font-bold text-black">back</button>
        </div>
      </div>

      <div className="hidden md:flex w-1/2 h-full relative z-10">
        <img src={sl} className="w-full h-full object-cover rounded-l-3xl" alt="banner"/>
      </div>

    </div>
  )
}

export default Register
