import { Suspense } from 'react'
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

  return (
    <>
     <Navber></Navber>
     <Suspense fallback={<span className='loading loading-spinner loading-md"'></span>}>
      <AvailablePlayer playersPromise={playersPromise}></AvailablePlayer>
     </Suspense>
     {/* <SelectedPlayers></SelectedPlayers> */}
     
    </>
  )
}

export default App
