import { fetchLogin } from "./services";
import { fetchLogin  } from "./services/authService";
import { render } from "./view";
import { state, stateUtils } from "./model";
import { fetchOnlineUsers } from "./services/userService";
import { fetchChannels } from "./services/channelService";

function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;
      
      fetchLogin(username)
        .then( ({ username }) => { 
          stateUtils.updateLoginState(username);
          return fetchOnlineUsers();
        })
        .then( ({ onlineUsers }) => {
          stateUtils.updateUsers(Object.keys(onlineUsers));
          return fetchChannels()
        })
        .then( ({ channels }) => { 
          stateUtils.updateChannel(channels);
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
