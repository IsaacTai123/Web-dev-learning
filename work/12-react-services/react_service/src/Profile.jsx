import { useState, useEffect } from 'react';
import Header from './Header';
import { fetchWord, fetchWordUpdate } from './services';
import { ERROR_MESSAGE_MAP } from './constants';
import './styles/profile.css';

function Profile({ username, onLogout, startLoading, stopLoading }) {
  const [ errMsg, setErrMsg ] = useState("");
  const [ storedWord, setStoredWord ] = useState("");
  const [ nextWord, setNextWord ] = useState("");

  useEffect(() => {
    startLoading("Loading user profile...");
    fetchWord()
      .then(({ storedWord }) => setStoredWord(storedWord))
      .catch((err) => {
        console.log('error');
        setErrMsg(ERROR_MESSAGE_MAP[err.error]);
      })
      .finally(() => stopLoading());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    startLoading("Updating stored word...");

    fetchWordUpdate(nextWord)
      .then(({ storedWord }) => { 
        setStoredWord(storedWord);
        setNextWord("");
        setErrMsg("");
      })
      .catch(({ error }) => { 
        if (error != "invalid-word") {
          return onLogout(error);
        }
        setErrMsg(ERROR_MESSAGE_MAP[error]);
      })
      .finally(() => stopLoading());
  }

  return (
    <>
      <Header onLogout={onLogout} startLoading={startLoading} />
      <main className="profile-view">
        <h2>User Profile</h2>
        {errMsg && <p className={`msg-base msg-error`}>{errMsg}</p>}
        <p>User name: {username}</p>
        <p>Stored Word: {storedWord || '""'}</p>
        <form className="stored-word" onSubmit={handleSubmit}>
          <label htmlFor="stored-word-input">Update stored word</label>
          <input
            id="stored-word-input"
            type="text"
            className="input stored-word-input"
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
