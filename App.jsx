
import React, { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import { WORDS, evaluateGuess } from "./gameLogic";
import "./App.css";

function App() {
  const [solutionWord, setSolutionWord] = useState("CRANE");
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

  const [keyStatuses, setKeyStatuses] = useState({});

  function handleKey(key) {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "Backspace") {
      setCurrentGuess((prev) => prev.slice(0, -1));
      return;
    }

    if (key === "Enter") {
      if (currentGuess.length !== 5) return;

      const updatedGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(updatedGuesses);
      setCurrentGuess("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (updatedGuesses.length === 6) {
        setGameStatus("LOST");
      }

      return;
    }

    if (/^[a-z]$/i.test(key) && currentGuess.length < 5) {
      setCurrentGuess((prev) => prev + key.toUpperCase());
    }
  }

  // Physical keyboard event handling
  useEffect(() => {
    function handlePhysicalKey(event) {
      if (
        event.key === "Enter" ||
        event.key === "Backspace" ||
        /^[a-z]$/i.test(event.key)
      ) {
        event.preventDefault();
        handleKey(event.key);
      }
    }

    window.addEventListener("keydown", handlePhysicalKey);

    return () => {
      window.removeEventListener("keydown", handlePhysicalKey);
    };
  }, [currentGuess, pastGuesses, gameStatus, solutionWord]);

  // Synchronize virtual keyboard colors
  useEffect(() => {
    const updatedStatuses = {};

    pastGuesses.forEach((guess) => {
      const results = evaluateGuess(guess, solutionWord);

      guess.split("").forEach((letter, index) => {
        const status = results[index];

        const priority = {
          absent: 1,
          present: 2,
          correct: 3
        };

        if (
          !updatedStatuses[letter] ||
          priority[status] > priority[updatedStatuses[letter]]
        ) {
          updatedStatuses[letter] = status;
        }
      });
    });

    setKeyStatuses(updatedStatuses);
  }, [pastGuesses, solutionWord]);

  function restartGame() {
    const newWord = WORDS[
      Math.floor(Math.random() * WORDS.length)
    ];

    setSolutionWord(newWord);
    setCurrentGuess("");
    setPastGuesses([]);
    setKeyStatuses({});
    setGameStatus("IN_PROGRESS");
  }

  return (
    <div className="app">
      <header>
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word!</p>
      </header>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
      />

      <Keyboard
        onKey={handleKey}
        keyStatuses={keyStatuses}
      />

      {gameStatus !== "IN_PROGRESS" && (
        <div className="modal">
          <div className="modal-content">
            <h2>
              {gameStatus === "WON"
                ? "Congratulations! You Won!"
                : "Game Over!"}
            </h2>

            <p>
              {gameStatus === "WON"
                ? "You guessed the correct word!"
                : `The correct word was ${solutionWord}.`}
            </p>

            <button onClick={restartGame}>
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
