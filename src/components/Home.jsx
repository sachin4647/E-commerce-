import React from 'react'
import Nav from './Nav.jsx'
import Slider from './Slider.jsx' 
import Cards from './Cards.jsx'
import Card from './Card.jsx'
import img1 from '../assets/sl6.png'
import Footer from './Footer.jsx'
import Im1 from '../assets/vegetables.png'
import Im2 from '../assets/fruits.png'
import Im3 from '../assets/grocery.png'
import Im4 from '../assets/daily_needs.png'
import Im5 from '../assets/cafe.png'
import Im6 from '../assets/offers.png'
function Home() {

  const n = [
      {
        name: "Vegetables",
        img: Im1,
        cap:"Fresh veggies. Zero compromise. Maximum taste."
      },
      {
        name: "Fruits",
        img: Im2,
        cap:"Fresh fruits, naturally sweet and full of goodness."
      },
      {
        name: "Groceries",
        img: Im3,
        cap:"Quality groceries, fresh and reliable every day."
      },
      {
        name: "Daily Needs",
        img: Im4,
        cap:"Pure, fresh daily essentials for your family."
      },
      {
        name: "Cafe",
        img: Im5,
        cap:"Hygienic café delights, prepared with care."
      },
      {
        name: "Flat Offers",
        img: Im6,
        cap:"Daily offers on your everyday essentials."
      }
    ]


  return (
    <>  
      <div className='flex flex-col gap-6 bg-[#D7F2CB]'>

        <Nav/>
        <Slider/>
        <div className='px-4 md:px-10 mt-5'>
          <div 
            className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-15'>

            {n.map((e,index)=>(
              <Card key={index} name={e.name} img_head={e.img} cap={e.cap}/>
            ))}

          </div>
        </div>
        <Footer/>
        
      </div>
    </>
  )
}

export default Home
