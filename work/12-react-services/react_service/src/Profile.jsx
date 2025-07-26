import { useState } from 'react';
import Header from './Header';
import './styles/profile.css';

function Profile({ username, onLogout }) {
  const [ message, setMessage ] = useState("");
  const [ storedWord, setStoredWord ] = useState("");
  const [ nextWord, setNextWord ] = useState("");

  const getMsgClass = () => {
    if (message.includes("not a valid")) return "msg-error";
    if (message.includes("secret word")) return "msg-success";
    return "msg-default";
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    // if (guess.length != 5) {
    //   setMessage(`${guess} was not a valid word`);
    // } else if (guess.toLowerCase() === secretWord.toLowerCase()) {
    //   setMessage(`${guess} is the secret word`);
    // } else {
    //   setMessage(`${guess} had ${compareLetters(guess, secretWord)} letters in common`);
    // }
    //
    // setGuess("");
  }

  return (
    <>
      <Header onLogout={onLogout} />
      <main className="profile-view">
        <h2>User Profile</h2>
        {message && <p className={`msg-base ${getMsgClass()}`}>{message}</p>}
        <p>User name: {username}</p>
        <p>Stored Word: {storedWord || '""'}</p>
        <form className="stored-word" onSubmit={handleSubmit}>
          <label htmlFor="storedWord-input">Update stored word</label>
          <input
            id="storedWord-input"
            type="text"
            className="input storedWord-input"
            onChange={(e) => setNextWord(e.target.value)}
          />
          <button type="submit" className="btn update-btn">Update</button>
        </form>
      </main>
    </>
  );
}

export default Profile;

