import { fetchLogin, fetchLogout  } from "./services/authService";
import { fetchSendMessage } from "./services/messageService";
import { render } from "./view";
import { state, stateUtils } from "./model";
import { initSessionWithRegister, handleLogoutFlow, withLoading } from "./utils/appFlow";

function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;

      withLoading("handling login request...", () => fetchLogin(username))
        .then( ({ username }) => initSessionWithRegister(username))
        .catch((err) => stateUtils.updateError(err));
    }
  })
}

function attachChatHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("msg-send-btn")) {
      const msg = document.querySelector(".msg-input").value;

      withLoading("sending message...", () => fetchSendMessage(state.currentChannel, msg)
        .then(({ message }) => stateUtils.updateMsg(state.currentChannel, message))
        .catch((err) => stateUtils.updateError(err))
      );
    }

    if (e.target.classList.contains("logout-btn")) {
      let logoutError = null;
      fetchLogout()
        .catch( ({err}) => logoutError = err)
        .finally(() => {
          handleLogoutFlow(logoutError);
          render(state);
        });
    }
  });
}

export { attachLoginHandlers, attachChatHandlers };
