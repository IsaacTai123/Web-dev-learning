import { fetchLogin } from "./services";
import { render } from "./view";
import { state, stateUtils } from "./model";

function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;
      
      fetchLogin(username)
        .then( ({ username }) => { 
          stateUtils.updateLoginState(username);
          render(state);
        })
        .catch( ({ error }) => {
          stateUtils.updateError(error);
          render(state);
        });
    }
  })
}

export { attachLoginHandlers };
