import { fetchLogin, fetchLogout, fetchSession, fetchWord, fetchWordUpdate } from "./services";
import { render } from "./view";
import { state, updateState, setWaiting, setError, clearStatus, clearAll } from "./model";

export function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;
      waitingRes();

      fetchLogin(username)
        .then( userInfo => {
          clearStatus();
          updateState({ currentUser: userInfo.username, isLoggedIn: true });
          return fetchWord();
        })
        .then( wordInfo => {
          updateState({ storedWord: wordInfo.storedWord })
          render(state);
        })
        .catch( err => { 
          if (err.status === 400 && err.error === "required-username") {
            setError("Invalid Username");
          } else if (err.status === 403 && err.error === "auth-insufficient") {
            setError("Username not allowed")
          }
          render(state);
        });
    }
  });
}

export function attachProfileHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("update-btn")) {
      e.preventDefault();
      const word = document.querySelector(".storedWord-input").value;

      waitingRes();

      fetchWordUpdate(word)
        .then(() => fetchWord())
        .then( wordInfo => {
          clearStatus();
          updateState({ storedWord: wordInfo.storedWord })
          render(state);
        })
        .catch( ({ status, error }) => { 
          if (status == 401 && error === "auth-missing") {
            clearAll();
            setError("Missing authentication! Please login again");
            render(state);
            return;
          }

          setError(error);
          render(state);
        });
    } 

    if (e.target.classList.contains("logout-btn")) {
      e.preventDefault();
      waitingRes("Logging out...");
      
      fetchLogout()
        .then(() => { 
          clearAll();
          render(state);
        })
        .catch( err => {
          setError(err.error);
          render(state);
        });
    } 
  });
}

function waitingRes(infoMsg) {
  setWaiting(infoMsg);
  render(state);
}
