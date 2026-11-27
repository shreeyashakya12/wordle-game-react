
export const WORDS = [
  "CRANE",
  "PLANT",
  "BREAD",
  "MOUSE",
  "LIGHT",
  "SMILE",
  "GRAPE",
  "CHAIR"
];

export function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remaining = {};

  // First check letters in correct positions
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
    } else {
      remaining[solution[i]] =
        (remaining[solution[i]] || 0) + 1;
    }
  }

  // Then check letters in different positions
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;

    if (remaining[guess[i]] > 0) {
      result[i] = "present";
      remaining[guess[i]]--;
    }
  }

  return result;
}
