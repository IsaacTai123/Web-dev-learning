import { useState } from 'react';
import { compareLetters } from "./gameLogic";

function Game({ onLogout }) {
  const [ guess, setGuess ] = useState("");
  const [ message, setMessage ] = useState("Please Enter 5-letter word to make a guess");
  const secretWord = "RECAT";

  const getMsgClass = () => {
    if (message.includes("not a valid")) return "msg-error";
    if (message.includes("secret word")) return "msg-success";
    return "msg-default";
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (guess.length != 5) {
      setMessage(`${guess} was not a valid word`);
    } else if (guess.toLowerCase() === secretWord.toLowerCase()) {
      setMessage(`${guess} is the secret word`);
    } else {
      setMessage(`${guess} had ${compareLetters(guess, secretWord)} letters in common`);
    }

    setGuess("");
  }

  return (
    <main className="game-view">
      <p className={`msg-base ${getMsgClass()}`}>{message}</p>
      <form className="guess-form" onSubmit={handleSubmit}>
        <input
          aria-label="guess 5-letter word"
          className="guess-input"
          value={guess}
          onInput={(e) => setGuess(e.target.value)}
        />
        <button className="submit-btn" type="submit">Submit</button>
      </form>
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </main>
  );
}

export default Game;
