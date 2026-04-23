import { useState } from 'react'
import { CheckYourBorn } from './components/games/CheckYourBorn'
import { GuessTheNum } from './components/games/GuessTheNum'
import { RockPaperScirors } from './components/games/RockPaperScirors'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <main>
    <CheckYourBorn />
    <GuessTheNum />
    <RockPaperScirors />
   </main>
  )}

export default App
