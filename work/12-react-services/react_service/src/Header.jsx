import './styles/header.css';

function Logout({ onLogout }) {

  return (
    <header>
      <button className="logout-btn" onClick={onLogout}>Logout</button>
    </header>
  );
}

export default Logout;
