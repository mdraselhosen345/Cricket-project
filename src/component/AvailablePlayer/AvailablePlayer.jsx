import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';
const AvailablePlayer = ({playersPromise, setAvailbleBalnce, avilablaBlance, purchasePlayers, setpurchasePlayers}) => {

    const playerData = use(playersPromise)
    console.log(playerData)
    return (
      <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 ">


     {
        playerData.map(player =><PlayerCard setpurchasePlayers={setpurchasePlayers}
          purchasePlayers={purchasePlayers} avilablaBlance={avilablaBlance} 
          setAvailbleBalnce={setAvailbleBalnce} player={player}></PlayerCard>)
     }


     </div>
    );
};

export default AvailablePlayer;