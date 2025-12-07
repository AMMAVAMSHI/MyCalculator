import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  // handle number/operator button click
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // calculate result
  const calculate = () => {
    try {
      // ⚠️ eval only for demo purposes
      // eslint-disable-next-line no-eval
      const res = eval(input);
      setResult(res.toString());
    } catch {
      setResult("Error");
    }
  };

  // clear all
  const clear = () => {
    setInput("");
    setResult("");
  };

  return (
    <div className="App">
      <h1>🧮 My Calculator</h1>

      {/* Calculator Box */}
      <div className="calculator-box">
        {/* Display Section */}
        <div className="display">
          <input type="text" value={input} placeholder="0" readOnly />
          <div className="result">{result}</div>
        </div>

        {/* Buttons Section */}
        <div className="buttons">
          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((val) =>
            val === "=" ? (
              <button key={val} onClick={calculate}>{val}</button>
            ) : (
              <button key={val} onClick={() => handleClick(val)}>{val}</button>
            )
          )}
          <button className="clear" onClick={clear}>C</button>
        </div>
      </div>
    </div>
  );
}

export default App;
