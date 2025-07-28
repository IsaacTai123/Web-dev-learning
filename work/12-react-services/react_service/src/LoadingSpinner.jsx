import './styles/spinner.css';
import spinner from './assets/spinner.svg';

function LoadingSpinner({ message }) {
  return (
    <div className="spinner">
      <img src={spinner} alt="Loading..." className="spinner-icon" />
      <p className="spinner-msg">{`Loading: ${message}`}</p>
    </div>
  )
}

export default LoadingSpinner;
