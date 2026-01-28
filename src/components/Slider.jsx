// import React from 'react'
// import sl1 from '../assets/sl1.png'
// import sl2 from '../assets/sl2.png'
// import sl3 from '../assets/sl3.png'
// import sl4 from '../assets/sl4.png'
// import sl5 from '../assets/sl5.png'
// import sl6 from '../assets/sl6.png'
// function Slider() {
//     const i=[sl1,sl2,sl3,sl4,sl5,sl6]
//   return (
//     <>
//       <style>
//         {`
//           @keyframes scrollX {
//             0% { transform: translateX(-75%); }
//             100% { transform: translateX(0); }
//           }
//         `}
//       </style>
//       <div className="h-115 w-screen  overflow-hidden flex items-center shadow-2xl">
//         <div className="flex gap-10" style={{ animation: "scrollX 5s linear infinite",width: "max-content"}}
//         >
//           {i.map((ij) => (
//             <img src={ij} className="h-100 w-200 object-cover"/>
//           ))}
//         </div>
//       </div>
//     </>
//   )
// }

// export default Slider

import React from 'react'
import sl1 from '../assets/sl1.png'
import sl2 from '../assets/sl2.png'
import sl3 from '../assets/sl3.png'
import sl4 from '../assets/sl4.png'
import sl5 from '../assets/sl5.png'
import sl6 from '../assets/sl6.png'

function Slider() {
  const images = [sl1, sl2, sl3, sl4, sl5, sl6]

  return (
    <>
      <style>
        {`
          @keyframes scrollX {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}
      </style>

      <div className="h-115 w-screen overflow-hidden flex items-center shadow-2xl">
        <div
          className="flex gap-10"
          style={{
            width: "max-content",
            animation: "scrollX 15s linear infinite"
          }}
        >
          {[...images, ...images].map((img, index) => (
            <img
              key={index}
              src={img}
              className="h-100 w-200 object-cover"
              alt=""
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default Slider
