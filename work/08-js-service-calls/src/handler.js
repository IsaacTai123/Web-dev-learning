import { fetchLogin, fetchSession, fetchWord, fetchWordUpdate } from "./services";
import { render } from "./view";
import { state, updateState } from "./model";

export function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;

      fetchLogin(username)
        .then( userInfo => {
          updateState({ currentUser: userInfo.username, error: "", isLoggedIn: true });
          return fetchWord();
        })
        .then( wordInfo => {
          updateState({ storedWord: wordInfo.storedWord })
          render(state);
        })
        .catch( err => { 
          updateState( { error: err.error } );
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

      fetchWordUpdate(word)
        .then(() => fetchWord())
        .then( wordInfo => {
          updateState({ storedWord: wordInfo.storedWord, error: "" })
          render(state);
        })
        .catch( ({ status, error }) => { 
          if (status == 401 || error === "auth-missing") {
            updateState({ currentUser: "", error: error, isLoggedIn: false });
            render(state);
            return;
          }

          updateState({ error });
          render(state);
        });
    } 
  });
}
