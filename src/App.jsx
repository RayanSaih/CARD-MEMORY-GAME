import { useState , useEffect } from 'react'
import HeadCard from "./memory_card/HeadCard"
import {Card} from "./memory_card/Card"
import './App.css'
import WinMessage from './memory_card/WinMessage'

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

  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched , setMatched] = useState([])
  const [score , setScore] = useState(0)
  const [moves , setMoves] = useState(0)
  const [isLocked, setisLocked] = useState(false)

  // console.log( [1,2,3,4,5,6].sort(()=> Math.random()-0.5));
  

  const handleShuffled =(array)=>{
    const shuffled = [...array].sort(()=> Math.random()-0.5)
    return shuffled
    // console.log(shuffled)
    }

  // console.log(valueCard)

  const initializeGame = () =>{
    //shuffel the card

    const shuffled = handleShuffled(valueCard)
    
    const finalList = shuffled.map((value,index) =>({ 
  
        id: index,
        value, 
        isMatched: false,
        isFlipped: false,
  
      }
    ))
    setMoves(0)
    setScore(0)
    setisLocked(false)
    setCards(finalList)
    setMatched([])
  }

  useEffect(() => {
    initializeGame()
  }, [])

  const handleOnClick = (card) => {
    // handle part of randomisation

      //===============
      if(card.isMatched || card.isFlipped || isLocked || flipped.length === 2){
        return;
      }

    const newCards =  cards.map(c => {
        if (c.id === card.id){
          return {...c,isFlipped:true}
        }else{
          return c;
        }
      })

      setCards(newCards)

      const cardFlipped = [...flipped,card.id]
      // console.log(cardFlipped)
      setFlipped(cardFlipped)

      if(flipped.length === 1 ){

        setisLocked(true)

        const firstCard = cards[flipped[0]] 
        
        //card is matched
        if (firstCard.value === card.value) {
          setMatched((prev) => [...prev, firstCard.id, card.id]);

          setTimeout(() => {
            setCards((prev) =>
              prev.map((c) =>
                c.id === card.id || c.id === firstCard.id
                ? { ...c, isMatched: true }
                : c
                )
              )
  
            // console.log(matched)
            // alert ("is matched")
            setMoves((perv)=>perv + 1)
            setScore((perv)=>perv + 1)
            setFlipped([])
            setisLocked(false)
            
          }, 500);

          
        }else{
          // flip back if isn't a match

          setTimeout(() => {

            const flipBackCard = cards.map((c)=>{
              if(cardFlipped.includes(c.id) || c.id === card.id){
                return{...c,isFlipped : false}
              }else {
                return c
              }
            })

            setMoves((perv)=>perv + 1)
            setCards(flipBackCard)
            setFlipped([])
            setisLocked(false)
            
            
          }, 1000);

        }
      }

}

const winMessage = score === 8
  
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
