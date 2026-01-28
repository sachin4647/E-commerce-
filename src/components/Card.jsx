import React from 'react'
import { useNavigate } from 'react-router-dom'
import Cards from './Cards.jsx'
function Card(props) {
  const navigate = useNavigate(props)
  
  return (
    <>
        <div className="flex p-5 justify-center flex-wrap " onClick={() => navigate("/category")}>
          <div className="relative w-300 text-center transition-transform duration-300 hover:scale-105 hover:[&_.card-content]:blur-sm hover:[&_.headline]:opacity-100 ">

            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
              <h1 className="headline text-white text-3xl font-bold opacity-0 transition-opacity duration-500">{props.name}</h1>
            </div>

            <div className="card-content p-5 hover:bg-green-600 bg-white text-white shadow-2xl rounded-3xl transition-all duration-500">
              <div className="h-32 w-32 mx-auto overflow-hidden rounded-full mb-5">
                <img src={props.img_head} className="h-full w-full object-cover transition-transform duration-300 hover:scale-110" alt="" />
              </div>

              <h1 className="text-2xl font-semibold">{props.user}</h1>

              <p className="my-5 font-bold text-black">{props.cap}</p>

            </div>

          </div>
        </div>

    </>
  )
}

export default Card
