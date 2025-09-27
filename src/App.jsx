import { Suspense, useState } from 'react'
import './App.css'
import AvailablePlayer from './component/AvailablePlayer/AvailablePlayer'
import SelectedPlayers from './component/SelectedPlayers/SelectedPlayers'
import Navber from './component/navber/Navber'

 const fetchPlayers = async () => {
  const res =await fetch("/players.json")
  return res.json()
 }  

function App() {
  const playersPromise = fetchPlayers()
  const [toggle, setToggle] = useState(false)
  const [avilablaBlance, setAvailbleBalnce] = useState(6000000000)
  const [purchasePlayers, setpurchasePlayers] = useState([])
  return (
    <>
     <Navber avilablaBlance={avilablaBlance}></Navber>
     <div className='flex justify-between items-center'>
       <h1 className='font-bold text-2xl'>Avilable players</h1>
      <div className='flex font-bold'>
        <button onClick={() => setToggle(true)} className={`py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 text-black ${toggle === true ? "bg-[#E7FE29]":""}`}>Available</button>
        <button onClick={() => setToggle(false)} className={`py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? "bg-[#E7FE29]":""}`}> Selected <span>{0}</span> </button>
      </div>
     </div>
     {
      toggle === true?<Suspense fallback={<span className='loading loading-spinner loading-xl"'></span>}>
      <AvailablePlayer setpurchasePlayers={setpurchasePlayers} purchasePlayers={purchasePlayers} avilablaBlance={avilablaBlance} setAvailbleBalnce={setAvailbleBalnce} playersPromise={playersPromise}></AvailablePlayer>
     </Suspense>:<SelectedPlayers></SelectedPlayers> 
     }
     
    </>
  )
}

export default App
