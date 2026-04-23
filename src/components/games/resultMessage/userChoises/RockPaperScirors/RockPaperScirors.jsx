import { useState } from "react";
import { data } from "./RockPaperScirors.content";
import { UserChoice } from "../UserChoice/UserChoice";

export function RockPaperScirors() {
  const choices = ["rock", "paper", "scissors"];
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  function getRandomIndex() {
    return Math.floor(Math.random() * choices.length);
  }
  function calculateWinner() {
    const randomIndex = getRandomIndex();
    setComputerChoice(choices[randomIndex]);

    if (userChoice === computerChoice) {
      setResult("It's a draw");
    } else if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      setResult("You win");
    } else {
      setResult("Dealer wins");
    }
  }
  return (
    <div>
      <h2>Rock Paper Scissors</h2>
      <p>Choose your move:</p>
      <UserChoice data={data} setUserChoice={setUserChoice} />
      <button onClick={calculateWinner}>Pick</button>
      <p>
        {result}. Dealer chosen: {computerChoice}
      </p>
    </div>
  );
}
