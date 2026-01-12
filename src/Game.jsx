import { useState, useRef, useEffect } from 'react'
import { WORD_LIST_5, WORD_LIST_3, WORD_LIST_4 } from './words'


/* Status*/
// None
// green:  correct placement
// red:    wrong placement
// yellow: In word but wrong placement

function getFrequencyArray(word) {
  let freq_array = Array(26).fill(0)
  for(let i = 0; i < word.length; i++) {
    const char_num = word[i].charCodeAt(0) - 65; /* get proper placement by subtracting from capital A ascii*/
    freq_array[char_num] += 1;

  }
  return freq_array;

}


/*-----------------COMPONENTS--------------------------------*/
function KeyElem({letterStatus, keyLetter}) {
  return (
    <div className={`key-char ${letterStatus || ''}`}>
      {keyLetter}
    </div>
  )

}

function Keyboard({ keyboardStatus }) {
  const key_rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

  return (
    <div className="keyboard">
      {key_rows.map(row => (
        <div className="keyboard-row" key={row}>
          {row.split("").map(letter => (
            <KeyElem
              key={letter}
              keyLetter={letter}
              letterStatus={keyboardStatus[letter]}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function PlayAgainButton({gameOver, resetFunc}) {
    if (!gameOver) return null;
    return (
        <>
        <button className="play-again-btn" onClick={resetFunc}>
            Play Again
        </button>
        </>
    )
}


function Square({value, onChange, disabled, inputRef, onKeyDown, letterStatus}) {
  return (
  <div className={`square ${letterStatus || ''}`} >
    <input type="text" 
    maxLength={1} 
    value={value} 
    onChange={onChange} 
    disabled={disabled}
    ref={inputRef}
    onKeyDown={onKeyDown}
    />
  </div>)
}

function Row({guess, isActive, handleChange, rowIndex, inputRefs, onKeyDown, statusRow, gameOver}) {
  return (
    <div className="row">
    {
      guess.map((letter, col_i) => (
        <Square 
          key={col_i} 
          value={letter} 
          onChange={(e) => handleChange(rowIndex, col_i, e.target.value)}  // e.target is the input element
          disabled={!isActive || gameOver} /*boolean based on prop, if row isnt active disable the squares*/
          inputRef={el => {
            inputRefs.current[rowIndex][col_i] = el;
          }}

          onKeyDown={(e) => onKeyDown(rowIndex, col_i, e)}  // passing down onKeyDown function defined in game

          letterStatus={statusRow[col_i]} //passing down letter status function in game, 
          // remember that letter parameter in this case is the input value

        />
      ))
    }
    </div>
  )
}


function Game({W_length, onGameOver, onFirstGuess}) {
  /*-----------------------------------------------HOOKS--------------------------------------*/
  const wordLength = W_length;
  /*changing wordlist based on the difficulty */
  let WORD_LIST;
  if(W_length === 3) {
    WORD_LIST = WORD_LIST_3
  }
  else if(W_length === 4) {
    WORD_LIST = WORD_LIST_4
  }
  else if(W_length === 5) {
    WORD_LIST = WORD_LIST_5
  }
/*--------------------------------------------*/

  const [currAttempt, setCurrAttempt] = useState(0);
  const [board, setBoard] = useState(Array.from({ length: 5 }, () => new Array(wordLength).fill('')));
  const [gameOver, setGameOver] = useState(false);
  //const guess = board[currAttempt]
  const [word, setWord] = useState(WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)]);  //inside is index value random btwn the word length
  
  const inputRefs = useRef(
    Array.from({ length: 5 }, () =>
      Array.from({ length: 5 }, () => null)
    )
  );
  useEffect(() => {
  if (currAttempt < 5) {
    inputRefs.current[currAttempt]?.[0]?.focus();
  }}, [currAttempt]);
  const [statusBoard, setStatusBoard] = useState(Array.from({ length: 5 }, () => new Array(wordLength).fill('')));
  /*-----------------------------------------KEYBOARD VISUAL CONSTANTS----------------------------------------*/
  const keyboardStatus = {};
  for(let row = 0; row < currAttempt; row++) {
    for (let col = 0; col < wordLength; col++){
    const charLetter = board[row][col];
    const charStatus = statusBoard[row][col];
    const prev = keyboardStatus[charLetter];

      if (charStatus === 'green') {
        keyboardStatus[charLetter] = 'green'
      }
      else if (charStatus === 'yellow' && prev !== 'green') {
        keyboardStatus[charLetter] = 'yellow'
      }
      else if(charStatus === 'gray' && prev === undefined) {
        keyboardStatus[charLetter] = 'gray'
      }
    }
  }



/*----------------------------------------------FUNCTIONS----------------------------------------*/
  function handleOnChange(rowIndex, colIndex, newLetter) {
    if (gameOver) return;
    if (rowIndex !== currAttempt) return;

    const nextBoard = board.map(row => [...row]); // Deep copy the board
    nextBoard[rowIndex][colIndex] = newLetter.toUpperCase();
    setBoard(nextBoard);

     // Move to next square using focus
    if (newLetter && colIndex < (wordLength - 1)) {
      const nextInput = inputRefs.current[rowIndex][colIndex + 1];
      nextInput?.focus();
    }
  }

  function handleKeyDown(rowIndex, colIndex, e) {
    // If backspace is pressed and current input is empty, go to previous
    if (e.key === 'Backspace' && !board[rowIndex][colIndex] && colIndex > 0) {
      const nextInput = inputRefs.current[rowIndex][colIndex - 1];
      nextInput?.focus();
    }
  }


  function checkWord() {
    const guessedWord = board[currAttempt].join(''); // Convert array to string
    
    if (guessedWord.length !== word.length) {
      alert('Please fill in all letters!');
      return;
    }

    // Call onFirstGuess on the first submission
    if (currAttempt === 0 && onFirstGuess) {
      onFirstGuess();
    }

    /* GET FREQUENCY MAP */
    const wordFreq = getFrequencyArray(word);


    /* CHECK AND UPDATE STATUS */
    const nextStatus = statusBoard.map(row => [...row]);

    for (let i = 0; i < wordLength; i++) {

      const charIndex = guessedWord[i].charCodeAt(0) - 65;

      if (word[i] === guessedWord[i] && wordFreq[charIndex] > 0) {
        nextStatus[currAttempt][i] = 'green';
        wordFreq[charIndex] -= 1;
      }
    }

    for(let j = 0; j < wordLength; j++) {
      const charIndex = guessedWord[j].charCodeAt(0) - 65;

      if (nextStatus[currAttempt][j] === 'green') {
        continue;
      }
      else {
        if (word.includes(guessedWord[j]) && wordFreq[charIndex] > 0) {
            nextStatus[currAttempt][j] = 'yellow';
            wordFreq[charIndex] -= 1;
        } else {
            nextStatus[currAttempt][j] = 'gray';
        }

      }
    }



    setStatusBoard(nextStatus);
    /*-------------------------------------------------------------------------*/

    /*-----------------------------CHECK CORRECTNESS-------------------------*/
    if (guessedWord === word) {
      alert(`Correct! You won in ${currAttempt + 1} attempts!`);
      //setGameOver(true);
      endGame();
      return;
    } 
    else {
      // Move to next attempt
      if (currAttempt < 4) {
        setCurrAttempt(currAttempt + 1);
      } 
      else {
        alert(`Game Over! No more attempts. The word was ${word}`);
        //setGameOver(true);
        endGame();
      }
      return;
    }
  }

function endGame() { //ends the game
    setGameOver(true)
    // Don't call resetGame here - it conflicts with the flow
}

function resetGame() { //resets the same game with same word length
    setBoard(Array.from({ length: 5 }, () => Array(wordLength).fill('')));
    setStatusBoard(Array.from({ length: 5 }, () => Array(wordLength).fill('')));
    setCurrAttempt(0);
    setGameOver(false);
    setWord(WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)])
    onGameOver() // Call this at the end to go back to menu
}

  /*-----------------Add keyboard event listener so pressing ENTER will submit guess----------*/
  useEffect(() => {
    function handleKeyPress(event) {
      if (event.key === 'Enter') {
        checkWord();
      }
    }

    window.addEventListener('keydown', handleKeyPress);

    // Cleanup function to remove listener when component unmounts
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [currAttempt, board]); // Re-run when these values change, allows constant update of new variables
/*---------------------------------------------------------------------------------------------*/

/*------------------------------------------------RETURN STATEMENT----------------------------------*/
  return (
    <>
    <div className="game-board">
      {board.map((guess, rowIndex) => (
        <Row
          key={rowIndex}
          rowIndex = {rowIndex}
          guess={guess}  // This matches the prop name in Row
          handleChange={handleOnChange}
          isActive={rowIndex === currAttempt}
          inputRefs={inputRefs}
          onKeyDown={handleKeyDown}
          statusRow={statusBoard[rowIndex]}
          gameOver={gameOver}
        />
      ))}
    </div>
    
    {gameOver && ( // this is how you do if for rendering components
      <div className='answer-display'> 
        <text className='answer-display-ans'>
          Answer: 
        </text>
        <br></br>
        <text className='answer-display-word'>
          {word}
        </text>
      </div>
    )}
    <div className='keyboard-display'>
      <Keyboard
      keyboardStatus={keyboardStatus}>
      </Keyboard>
    </div>
    <div className='replay-button'>
      <PlayAgainButton 
      resetFunc={resetGame}
      gameOver={gameOver}
      >
      </PlayAgainButton>
    </div>
    </>
  );
}

export default Game