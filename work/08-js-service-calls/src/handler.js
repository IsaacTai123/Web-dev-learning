import { fetchLogin, fetchSession } from "./services";
import { render } from "./view";
import { state, updateState } from "./model";

export function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;

      fetchLogin(username)
        .then( userInfo => {
          updateState({ currentUser: userInfo.username, isLoggedIn: true });
          render(state);
        })
        .catch( errorObj => { 
          updateState( { error: errorObj.error } );
          render(state);
        })
    }
  });
}
