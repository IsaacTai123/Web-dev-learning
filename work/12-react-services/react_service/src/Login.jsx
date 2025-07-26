import { useState } from 'react';
import './styles/login.css';

function Login({ onLogin }) {
  const [ username, setUsername ] = useState("");
  const [ errorMsg, setErrorMsg ] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "dog") {
      setErrorMsg("Username is not a valid user");
    } else if (!/^[a-zA-Z0-9]+$/.test(username)) {
      setErrorMsg("Username contains invalid characters");
    } else {
      onLogin(username);
    }
  }

  return (
    <main className="login-view">
      { errorMsg && <p className="msg-base msg-error">{errorMsg}</p>}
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
