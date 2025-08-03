import { useState } from 'react';
import { fetchLogin } from './services';
import { ERROR_MESSAGE_MAP } from './constants';
import './styles/login.css';
import { validateUsername, getMsgClass } from './validation';

function Login({ onLogin, message: externalMsg, startLoading, stopLoading }) {
  const [ username, setUsername ] = useState("");
  const [ message, setMessage ] = useState(ERROR_MESSAGE_MAP[externalMsg] || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const errorMsg = validateUsername(username);
    if (errorMsg) {
      return setMessage(errorMsg);
    }

    startLoading("Logging in...");
    fetchLogin(username)
      .then(() => onLogin(username))
      .catch((err) => setMessage(ERROR_MESSAGE_MAP[err.error]))
      .finally(() => stopLoading());
  }

  return (
    <main className="login-view">
      {message && <p className={`msg-base ${getMsgClass()}`}>{message}</p>}
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="input-field">
          <label htmlFor="username">Username: </label>
          <input 
            id="username"
            className="input login-input" 
            value={username} 
            onInput={(e) => setUsername(e.target.value)}
          /> 
        </div>
        <button className="btn login-btn" type="submit">Login</button>
      </form>
    </main>
  )
}

export default Login;
