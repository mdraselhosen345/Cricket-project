import React, { use } from 'react';
import  imgPng from "../../assets/imgPng.png";
import flagImg from "../../assets/flag.png";
const AvailablePlayer = ({playersPromise}) => {

    const playerData = use(playersPromise)
    console.log(playerData)
    return (
      <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 ">


     {
        playerData.map(player => <div className="card bg-base-100 shadow-sm p-4">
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
                <button className="btn">Chouse Player</button>
                </div>
              </div>
            </div>)
     }


     </div>
    );
};

export default AvailablePlayer;