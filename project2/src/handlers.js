import { fetchLogin, fetchLogout  } from "./services/authService";
import { fetchSendMessage } from "./services/messageService";
import { render } from "./view";
import { state, stateUtils } from "./model";
import { initializeUserSession, handleLogoutFlow, withLoading } from "./utils/appFlow";

function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;

      withLoading("handling login request...", () => fetchLogin(username))
        .then( ({ username }) => initializeUserSession(username))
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
      fetchLogout()
        .catch((err) => handleLogoutFlow(err))
        .finally(() => render(state));
    }
  });
}

export { attachLoginHandlers, attachChatHandlers };
