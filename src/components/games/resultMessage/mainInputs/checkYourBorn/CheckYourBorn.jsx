import { useState } from "react";
import { ResultMessage } from "../../resultMessage.jsx";
import { MainInput } from "../MainInput.jsx";

export function CheckYourBorn() {
  const [born, setBorn] = useState("");
  const [result, setResult] = useState(null);
  function handleCheck() {
    if (!born) {
      setResult("Please enter your birth year.");
      return;
    }
    setResult(
      calculatedAge
        ? "You were born in a leap year"
        : "You were not born in a leap year",
    );
  }
  const calculatedAge =
    (born % 4 === 0 && born % 100 !== 0) || born % 400 === 0;
  return (
    <div className="check-your-born">
      <h2>Check Your Born</h2>
      <MainInput type="number" placeholder="Enter your birth year" value={born} onChange={(e) => setBorn(e.target.value)} />
      <button onClick={handleCheck}>Check</button>
      <ResultMessage result={result} />
    </div>
  );
}
