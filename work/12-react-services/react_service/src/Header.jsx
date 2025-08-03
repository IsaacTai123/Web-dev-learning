import { fetchLogout } from './services';
import './styles/header.css';

function Logout({ onLogout, startLoading }) {

  const handleLogout = () => {
    startLoading("Logging out...");

    fetchLogout()
      .finally(() => {
        onLogout();
      });
  }

  return (
    <header>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>
    </header>
  );
}

export default Logout;
