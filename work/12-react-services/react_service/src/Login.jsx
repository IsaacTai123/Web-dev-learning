import { useState } from 'react';
import { fetchLogin } from './services';
import { ERROR_MESSAGE_MAP } from './constants';
import './styles/login.css';

function Login({ onLogin, message: externalMsg, startLoading, stopLoading }) {
  const [ username, setUsername ] = useState("");
  const [ message, setMessage ] = useState(ERROR_MESSAGE_MAP[externalMsg] || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "dog") {
      return setMessage("Username is not a valid user");
    } else if (!/^[a-zA-Z0-9]+$/.test(username)) {
      return setMessage("Username contains invalid characters");
    } 

    startLoading("Logging in...");
    fetchLogin(username)
      .then(() => onLogin(username))
      .catch((err) => setMessage(ERROR_MESSAGE_MAP[err.error]))
      .finally(() => stopLoading());
  }

  const getMsgClass = () => {
    if (typeof message !== 'string') return "";
    return message.includes("loading") ? "msg-loading" : "msg-error";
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
