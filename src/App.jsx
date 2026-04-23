import { useState } from "react";
import { CheckYourBorn } from "./components/games/resultMessage/mainInputs/checkYourBorn/CheckYourBorn.jsx";
import { GuessTheNum } from "./components/games/resultMessage/mainInputs/guessTheNum/GuessTheNum.jsx";
import { RockPaperScirors } from "./components/games/resultMessage/userChoises/RockPaperScirors/RockPaperScirors.jsx";
import { Calculator } from "./components/games/resultMessage/userChoises/calculator/Calculator.jsx";
import { TimeCalculator } from "./components/games/resultMessage/mainInputs/timeCalculator/TimeCalculator.jsx";
import { WriteThreeNum } from "./components/games/resultMessage/mainInputs/writeThreeNum/WriteThreeNum.jsx";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <CheckYourBorn />
      <GuessTheNum />
      <RockPaperScirors />
      <Calculator />
      <TimeCalculator />
      <WriteThreeNum />
    </main>
  );
}

export default App;
