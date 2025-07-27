import { useState, useEffect } from 'react';
import Header from './Header';
import { fetchWord, fetchWordUpdate } from './services';
import { ERROR_MESSAGE_MAP } from './constants';
import './styles/profile.css';

function Profile({ username, onLogout }) {
  const [ errMsg, setErrMsg ] = useState("");
  const [ storedWord, setStoredWord ] = useState("");
  const [ nextWord, setNextWord ] = useState("");

  useEffect(() => {
    fetchWord()
      .then(({ storedWord }) => setStoredWord(storedWord))
      .catch((err) => {
        console.log('error');
        setErrMsg(ERROR_MESSAGE_MAP[err.error]);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetchWordUpdate(nextWord)
      .then(({ storedWord }) => { 
        setStoredWord(storedWord);
        setNextWord("");
      })
      .catch(({ error }) => { 
        onLogout(error);
      });
  }

  return (
    <>
      <Header onLogout={onLogout} />
      <main className="profile-view">
        <h2>User Profile</h2>
        {errMsg && <p className={`msg-base msg-error`}>{errMsg}</p>}
        <p>User name: {username}</p>
        <p>Stored Word: {storedWord || '""'}</p>
        <form className="stored-word" onSubmit={handleSubmit}>
          <label htmlFor="storedWord-input">Update stored word</label>
          <input
            id="storedWord-input"
            type="text"
            className="input storedWord-input"
            value={nextWord}
            onChange={(e) => setNextWord(e.target.value)}
          />
          <button type="submit" className="btn update-btn">Update</button>
        </form>
      </main>
    </>
  );
}

export default Profile;
