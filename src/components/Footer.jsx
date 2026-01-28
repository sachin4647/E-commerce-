import React from 'react'
import { RiFacebookCircleLine } from "react-icons/ri";
import { CiTwitter } from "react-icons/ci";
import { FiYoutube } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
function Footer() {
    const a = [
        {
            head:"Product",
            sub:["Veg","Fruit","Cafe","Grocery"]
        },
        {
            head:"Advantage",
            sub: ["Fast Delivery", "Best Prices", "Quality Products","Flat Offers"]
        },
        {
            head:"About",
            sub: ["Terms & Conditions", "Privacy Policy", "Refund Policy", "FAQs"]
        },
        {
            head:"Contact",
            sub:[<RiFacebookCircleLine size={40}/>,<CiTwitter size={40}/>,<FiYoutube size={40}/>,<FaInstagram size={40}/>]
        }
    ]

  return (
    <>
        <div className='h-130 border-dotted bg-[#123E1D]'>
            <div className='h-50  flex items-center justify-between'>
                <div className='h-40 w-150 ml-5 text-3xl text-white italic font-mono'>
                    Your <span className='text-red-700 underline'>trusted</span> destination for quality products, seamless shopping, and fast delivery.
                </div>
                <div className='h-40 w-180  flex justify-around items-center'>
                    <input type="text" placeholder='FeedBack' className='h-15 w-110 rounded-2xl border-2 bg-white duration ease-in hover:scale-110 hover:transition-all '/>
                    <button className='h-10 w-30 shadow-2xl bg-white hover:bg-blue-400 duration ease-in hover:scale-110 hover:transition-all border-2 rounded-2xl'>Send</button>
                </div>
            

            </div>
            <div className='h-80 flex gap-3 justify-around items-center '>
                {
                    a.map((e)=>{
                        return(
                        <div className='h-70 w-70  flex items-center justify-center flex-col '><span className='text-amber-50 font-bold text-4xl '>{e.head}</span><br />
                            {e.sub?.map((item) => (
                                <li className='text-white list-none'>{item}</li>
                            ))}
                        </div>)
                    })
                }
                
            </div>

        </div>
    </>
  )
}

export default Footer
