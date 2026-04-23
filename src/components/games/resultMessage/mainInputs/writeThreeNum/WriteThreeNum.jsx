import { useState } from "react";
import { MainInput } from "../MainInput.jsx";

export function WriteThreeNum() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState("");

  const nums = [
    { value: num1, set: setNum1, placeholder: "Number 1" },
    { value: num2, set: setNum2, placeholder: "Number 2" },
    { value: num3, set: setNum3, placeholder: "Number 3" },
  ];

  function calculateBiggerNumbers() {
    const maxNum = Math.max(Number(num1), Number(num2), Number(num3));

    setResult(`The biggest number is: ${maxNum}`);
  }

  return (
    <div>
      <h2>Write Three Numbers</h2>

      {nums.map((item, index) => (
        <MainInput
          key={index}
          type="number"
          value={item.value}
          onChange={(e) => item.set(e.target.value)}
          placeholder={item.placeholder}
        />
      ))}

      <button onClick={calculateBiggerNumbers}>Calculate</button>

      <p>{result}</p>
    </div>
  );
}
