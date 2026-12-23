import { useState , useEffect } from 'react'
import HeadCard from "./memory_card/HeadCard"
import {Card} from "./memory_card/Card"
import './App.css'
import WinMessage from './memory_card/WinMessage'
import { logicGame } from './hook/LogicGame'

const valueCard = [
  "🍎",
  "🍇",
  "🍉",
  "🍊",
  "🍋",
  "🍋‍🟩",
  "🥭",
  "🍍",
  "🍎",
  "🍇",
  "🍉",
  "🍊",
  "🍋",
  "🍋‍🟩",
  "🥭",
  "🍍",
  ]
function App() {

const {cards , score , moves , handleOnClick , handleShuffled , winMessage , initializeGame} = logicGame(valueCard)

  return (
    <>
    <div className="app">

      <HeadCard score = {score} moves = {moves}  onReset={initializeGame} />

      {winMessage && <WinMessage moves ={moves}/>  }  

      <div className="cards-grid">

        {cards.map( card => { return (<Card key={card.id} card = {card}  onClick = {handleOnClick}/>)})}

      </div>

    </div>
    </>
  )
}

export default App
