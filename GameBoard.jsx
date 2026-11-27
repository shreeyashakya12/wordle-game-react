
import React from "react";
import Row from "./Row";
import { evaluateGuess } from "../gameLogic";

function GameBoard({
  pastGuesses,
  currentGuess,
  solutionWord
}) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }, (_, index) => {
        const guess = pastGuesses[index] || "";

        const result = guess
          ? evaluateGuess(guess, solutionWord)
          : [];

        const isCurrentRow = index === pastGuesses.length;

        return (
          <Row
            key={index}
            guess={isCurrentRow ? currentGuess : guess}
            result={result}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
