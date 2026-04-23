import { useState } from "react";
import { MainInput } from "../MainInput";
import { ResultMessage } from "../../resultMessage";
export function TimeCalculator() {
    const [time, setTime] = useState("");
    const [result, setResult] = useState("");
    function calculateTime() {
        const totalSeconds = parseFloat(time);
        const days = Math.floor(totalSeconds / 86400);
        let remainingSeconds = totalSeconds % 86400;
        const hours = Math.floor(remainingSeconds / 3600);
        remainingSeconds %= 3600;
        const minutes = Math.floor(remainingSeconds / 60);
        remainingSeconds %= 60;
        const seconds = Math.floor(remainingSeconds);
        setResult(`${days} days, ${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }
    return (
        <div>
            <h2>Time Calculator</h2>
            <MainInput placeholder="Enter time in seconds" type="number" value={time} onChange={(e) => setTime(e.target.value)} />
            <button onClick={calculateTime}>Calculate</button>
            <ResultMessage result={result} />
        </div>
    );
}