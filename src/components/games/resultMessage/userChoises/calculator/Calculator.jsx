import { useState } from "react";
import { calculatorContent } from "./Calculator.content.js";
import { UserChoice } from "../UserChoice/UserChoice.jsx";
import { ResultMessage } from "../../resultMessage.jsx";

export function Calculator() {
  const [num1, setNum1] = useState("0");
  const [num2, setNum2] = useState("0");
  const [action, setAction] = useState("");
  const [result, setResult] = useState("");
  function calculate() {
    const number1 = parseFloat(num1);
    const number2 = parseFloat(num2);
    const calcResult =
      action === "add"
        ? number1 + number2
        : action === "subtract"
          ? number1 - number2
          : action === "multiply"
            ? number1 * number2
            : action === "divide"
              ? number2 !== 0
                ? number1 / number2
                : "Cannot divide by zero"
              : "Select an operation";
    if (result === null) {
      setResult("0");
    }

    setResult(calcResult);
  }
  return (
    <div>
      <h2>Calculator</h2>
      <input
        placeholder="Enter first number"
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <div></div>
      <input
        placeholder="Enter second number"
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <UserChoice data={calculatorContent} setUserChoice={setAction} />
      <button onClick={calculate}>Calculate</button>

      <ResultMessage result={result} />
    </div>
  );
}
