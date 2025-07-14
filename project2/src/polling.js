import { state, stateUtils } from "./model";
import { fetchOnlineUsers } from "./services/userService";
import { fetchChannelMessages } from "./services/messageService";
import { render, renderOnlineUsers, renderMessages } from "./view";

let pollingId = null;

export function startPolling() {
  stopPolling();

  pollingId = setInterval(() => {
    fetchChannelMessages()
      .then( ({ messages }) => {
        stateUtils.loadExistMsg(state.currentChannel, messages);
        return fetchOnlineUsers();
      })
      .then( ({ onlineUsers }) => {
        stateUtils.updateUsers(Object.keys(onlineUsers));
        renderOnlineUsers(state);
        renderMessages(state);
      })
      .catch( ({ error }) => {
        stateUtils.updateError(error);
        renderWithInputText();
      });
  }, 5000);
}

export function stopPolling() {
  if (pollingId !== null) {
    clearInterval(pollingId);
    pollingId = null;
  }
}

function renderWithInputText() {
  const inputEl = document.querySelector(".msg-input");
  const preserveTxt = inputEl ? inputEl.value : "";

  render(state);

  // if auth-missing happened, there will be no input box
  const newInputEl = document.querySelector(".msg-input");
  if (newInputEl) {
    newInputEl.value = preserveTxt;
  }
}
