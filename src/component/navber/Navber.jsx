import React from 'react';
import navImg from "../../assets/logo.png"
import dollarPng from "../../assets/images.png"
const  Navber = ({avilablaBlance}) => {

  return (
 
      <div className="navbar max-w-[1250px] mx-auto">
         <div className="flex-1">
             <a className="text-xl">
             <img className="w-[60px] h-[60px]" src={navImg} alt="" />
             </a>
      </div>
         <div className="flex items-center">
             <button className="btn">
              <span className="mr-1">{avilablaBlance}</span>
              <span className="mr-1">Coin</span>
              <img class="rounded-4xl w-[25px]" src={dollarPng} alt="" />
             </button>
          </div>
     </div>
   
  )
}

export default Navber