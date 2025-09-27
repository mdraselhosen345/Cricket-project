import React, { useState } from 'react';
import  imgPng from "../../assets/imgPng.png";
import flagImg from "../../assets/flag.png";

const PlayerCard = ({player, setAvailbleBalnce, avilablaBlance}) => {
    const [isSelected, setIsSelected] = useState(false)
    return (
       <div className="card bg-base-100 shadow-sm p-4">
                    <figure>
                        <img src={player.playerImage} className="w-full h-[300px]" alt="Shoes" />
                    </figure>
                    
                     <div className="mt-4">
                        <div className='flex'>
                           <img className='w-[25px] h-[25px] rounded-2xl' src={imgPng} alt="" />
                           <h2 className="card-title ml-2">{player.playerName}</h2>
                        </div>
                     
                        <div className="flex justify-between mt-4 items-baseline-last border-b-1 border-gray-400  pb-2 ">
                           <div className="flex">
                               <img className='w-[20px] h-[20px]' src={flagImg} alt="" />
                                <span className='ml-2'>{player.playerCountry}</span>
                           </div>
                           <button>{player.playerRole}</button>
                        </div>
       
                        <div className='flex justify-between font-bold'>
                           <span className='font-bold'>Rating</span>
                           <span>{player.playerRating}</span>
                        </div>
                        <div className='flex justify-between'>
                           <span className='font-bold'>playerRole</span>
                           <span>{player.playerRole}</span>
                        </div>
       
                       <div className="card-actions flex justify-between items-center mt-4">
                       <p className='font-bold'>${player.price}</p>
                       <button disabled={isSelected} onClick={()=> {
                        setIsSelected(true),
                        setAvailbleBalnce( avilablaBlance-player.price) 
                    }} 
                       className="btn">{isSelected === true?"Selected":"Choose player"}</button>
                       </div>
                     </div>
                   </div>
    )
};

export default PlayerCard;
