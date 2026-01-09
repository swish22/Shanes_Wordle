import { useState, useRef, useEffect } from 'react'
import './App.css'
import Game from './Game';
import { WORD_LIST_5, WORD_LIST_3, WORD_LIST_4} from './words'



function App() {
  /* ADD BUTTONS FOR 3 Letter, 4 letter, 5 lettter and play again*/
  const [gameStarted, setGameStarted] = useState(false)
  const [wordLength, setWordLength] = useState(5);
  const [firstGuessSubmit, setFirstGuessSubmit] = useState(false)


  function startGame(length) {
    setWordLength(length);
    setGameStarted(true);
    setFirstGuessSubmit(false)
  }

  function resetGame() {
    setGameStarted(false);
    setFirstGuessSubmit(false)
  }

  function handleFirstGuess() {
    setFirstGuessSubmit(true)
  }




  /*-----------------------------RETURN STATEMENT-------------------------*/
  return (
    <>
    <div className='App-header'>
      <h1>Shane's Wordle</h1>
    </div>

    {!gameStarted ? ( //show only buttons if game hasnt started yet
    <div className='level-buttons'>
      <button className='easy-button' onClick={() => startGame(3)}> easy </button>
      <button className='medium-button' onClick={() => startGame(4)}> medium </button>
      <button className='hard-button' onClick={() => startGame(5)}> hard </button>
    </div>
    ) : ( //show this once game has started
    <>
    {!firstGuessSubmit && ( //if first guess is submitted get rid of buttons otherwise show
    <div className='level-buttons'>
      <button className='easy-button' onClick={() => startGame(3)}> easy </button>
      <button className='medium-button' onClick={() => startGame(4)}> medium </button>
      <button className='hard-button' onClick={() => startGame(5)}> hard </button>
    </div>
    )} 
      

    <div className='wordle-game'>
        {/* Add key prop to force remount when wordLength changes */}
        <Game key={wordLength} W_length={wordLength} onGameOver={resetGame} onFirstGuess={handleFirstGuess}/>
    </div>
    </>
  )}
  </>
  )
}

export default App
