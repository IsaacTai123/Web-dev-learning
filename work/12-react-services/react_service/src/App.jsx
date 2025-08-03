import { useEffect, useState } from 'react'
import './styles/App.css'
import Login from './Login';
import Profile from './Profile';
import LoadingSpinner from './LoadingSpinner';
import { fetchSession } from './services';
import useLoading from './hooks/useLoading';

function App() {
  const [ username, setUsername ] = useState("");
  const [ isLoggedIn, setLoggedIn ] = useState(false);
  const [ message, setMessage ] = useState("");
  const { loading, startLoading, stopLoading } = useLoading();
  
  useEffect(() => {
    startLoading("Verifying Authentication...");
    fetchSession()
      .then(({ username }) => { handleLogin(username) })
      .catch(() => handleLogout())
      .finally(() => stopLoading());
  }, []);

  const handleLogin = (username) => {
    setUsername(username);
    setLoggedIn(true);
    stopLoading();
  };

  const handleLogout = (err) => {
    setUsername("");
    setLoggedIn(false);
    setMessage(err);
    stopLoading();
  }

  return (
    <div className="app">
      {loading.isLoading && 
        <LoadingSpinner message={loading.loadingMsg} />
      }
      {
        isLoggedIn 
        ? <Profile username={username} onLogout={handleLogout} startLoading={startLoading} stopLoading={stopLoading} />
        : <Login onLogin={handleLogin} message={message} startLoading={startLoading} stopLoading={stopLoading}/>
      }
    </div>
  );
}

export default App
