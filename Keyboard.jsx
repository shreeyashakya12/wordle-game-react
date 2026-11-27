
import React from "react";

const keyboardRows = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard">
      {keyboardRows.map((row, index) => (
        <div className="keyboard-row" key={index}>

          {index === 2 && (
            <button
              className="wide-key"
              onClick={() => onKey("Enter")}
            >
              ENTER
            </button>
          )}

          {row.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${keyStatuses[letter] || ""}`}
              onClick={() => onKey(letter)}
            >
              {letter}
            </button>
          ))}

          {index === 2 && (
            <button
              className="wide-key"
              onClick={() => onKey("Backspace")}
            >
              ⌫
            </button>
          )}

        </div>
      ))}
    </div>
  );
}

export default Keyboard;
