import { useState } from 'react';
import './App.css';
import Login from './Login';
import Game from './Game';

function App() {
  const [ username, setUsername ] = useState("");
  const [ isLoggedIn, setLoggedIn ] = useState(false);

  const handleLogin = (username) => {
    setUsername(username);
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setUsername("");
    setLoggedIn(false);
  }

  return (
    <div className="app">
      {
        isLoggedIn 
        ? <Game onLogout={handleLogout}/>
        : <Login onLogin={handleLogin}/>
      }
    </div>
  );
}

export default App;
