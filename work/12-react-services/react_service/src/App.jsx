import { useState } from 'react'
import './styles/App.css'
import Login from './Login';
import Profile from './Profile';

function App() {
  const [ _, setUsername ] = useState("");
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
        ? <Profile username onLogout={handleLogout}/>
        : <Login onLogin={handleLogin}/>
      }
    </div>
  );
}

export default App
