import { useEffect, useState } from 'react'
import './styles/App.css'
import Login from './Login';
import Profile from './Profile';
import { fetchSession } from './services';

function App() {
  const [ username, setUsername ] = useState("");
  const [ isLoggedIn, setLoggedIn ] = useState(false);
  const [ message, setMessage ] = useState("");
  
  useEffect(() => {
    fetchSession()
      .then(({ username }) => { handleLogin(username) })
      .catch(() => handleLogout());
  }, []);

  const handleLogin = (username) => {
    setUsername(username);
    setLoggedIn(true);
  };

  const handleLogout = (err) => {
    setUsername("");
    setLoggedIn(false);
    setMessage(err);
  }

  return (
    <div className="app">
      {
        isLoggedIn 
        ? <Profile username={username} onLogout={handleLogout} />
        : <Login onLogin={handleLogin} message={message} />
      }
    </div>
  );
}

export default App
