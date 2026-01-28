// import React from 'react'
// import Cards from './Cards.jsx'
// function Category() {
//     const a = [1,2,3,4,5,6,7,8,9,10]
//   return (
//     <>
//         <div className='grid grid-rows-3 grid-cols-4 gap-10'>
//             {a.map(()=><Cards/>)}
//         </div>
//     </>
//   )
// }

// export default Category
import React from "react";
import Cards from "./Cards.jsx";
import { useNavigate } from "react-router-dom";

function Category() {
  const navigate = useNavigate();
  const a = [1,2,3,4,5,6,7,8,9,10];

  return (
    <>
      <button className="fixed top-2 right-1 h-12 w-12 rounded-full bg-black text-white text-2xl font-bold flex items-center justify-center shadow-lg hover:bg-red-600 transition" onClick={() => navigate("/")}>✕</button>
      <div className="grid grid-rows-3 grid-cols-4 gap-10 p-10">
        {a.map(() => <Cards/>)}
      </div>
    </>
  );
}

export default Category;
