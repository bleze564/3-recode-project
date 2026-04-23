import { useState } from "react";
import { ResultMessage } from "../../resultMessage.jsx";
import { MainInput } from "../MainInput.jsx";

export function GuessTheNum() {
  const [randomNum, setRandomNum] = useState(generateNumber());
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);
    function generateNumber() {
      return Math.floor(Math.random() * 10) + 1;
    }
   const handleGuess = () => {
   if (guess == randomNum) {
        setResult(`Congratulations. You guessed the number ${randomNum}`);

      }
      else if (!guess) {
      setResult("Please enter a number between 1 and 10.");
      return
      }
        else {
          setResult(`Sorry, the number was ${randomNum}. Try again`);
  
        }
        setRandomNum(generateNumber())
    }



  return(
    <div>
        <h2>Guess the Number</h2>
        <MainInput placeholder="Try to guess" type="number" value={guess} onChange={(e) => setGuess(e.target.value)} />
        <button
        onClick={handleGuess}>Submit</button>
        <ResultMessage result={result} />
    </div>
  )
}