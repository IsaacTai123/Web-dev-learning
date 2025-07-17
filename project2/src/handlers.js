import { fetchLogin, fetchLogout  } from "./services/authService";
import { fetchSendMessage } from "./services/messageService";
import { state, stateUtils } from "./model";
import { initSessionWithRegister, handleLogoutFlow, withLoading, syncMsgsOnlineUsers, startMessageUserPolling } from "./utils/appFlow";
import { render } from "./view";
import { stopPolling } from "./utils/polling";

function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;

      if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        stateUtils.updateError({ error: "invalid-username" });
        render(state);
        return;
      }

      withLoading("handling login request...", () => fetchLogin(username)
        .then( ({ username }) => initSessionWithRegister(username))
        .catch((err) => stateUtils.updateError(err))
      );
    }
  })
}

function attachChatHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("msg-send-btn")) {
      const msg = document.querySelector(".msg-input").value;

      if (!msg || !msg.trim()) {
        stateUtils.updateError({ error: "empty-message" });
        render(state);
        return;
      }

      withLoading("sending message...", () => fetchSendMessage(state.currentChannel, msg)
        .then(({ message }) => stateUtils.updateMsg(state.currentChannel, message))
        .catch((err) => stateUtils.updateError(err))
      );
    }

    if (e.target.classList.contains("logout-btn")) {
      let logoutError = null;
      withLoading("Loging out...", () => fetchLogout()
        .catch( ({err}) => logoutError = err)
        .finally(() => handleLogoutFlow(logoutError))
      );
    }

    if (e.target.classList.contains("channel-btn")) {
      const channel = e.target.textContent.trim();
      stopPolling();
      withLoading("loading message...", () => syncMsgsOnlineUsers(channel)
        .catch((err) => stateUtils.updateError(err))
      )
        .then(() => startMessageUserPolling(channel));
    }
  });
}

export { attachLoginHandlers, attachChatHandlers };
