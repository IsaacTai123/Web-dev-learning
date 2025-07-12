import { fetchLogin  } from "./services/authService";
import { fetchSendMessage } from "./services/messageService";
import { render } from "./view";
import { state, stateUtils } from "./model";
import { fetchOnlineUsers } from "./services/userService";
import { fetchChannels } from "./services/channelService";
import { fetchChannelMessages } from "./services/messageService";

function attachLoginHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("login-btn")) {
      e.preventDefault();

      const username = document.querySelector(".login-input").value;
      
      fetchLogin(username)
        .then( ({ username, time }) => { 
          stateUtils.updateLoginState(username);
          return fetchOnlineUsers(username, time);
        })
        .then( ({ onlineUsers }) => {
          stateUtils.updateUsers(Object.keys(onlineUsers));
          return fetchChannels()
        })
        .then( ({ channels }) => {
          stateUtils.updateChannel(channels);
          return fetchChannelMessages();
        })
        .then( ({ messages }) => {
          stateUtils.loadExistMsg(state.currentChannel, messages);
          render(state);
        })
        .catch( ({ error }) => {
          stateUtils.updateError(error);
          render(state);
        });
    }
  })
}

function attachChatHandlers() {
  document.querySelector(".app").addEventListener("click", (e) => {
    if (e.target.classList.contains("msg-send-btn")) {
      const msg = document.querySelector(".msg-input").value;

      // TODO: show processing

      fetchSendMessage(state.currentChannel, msg)
        .then(({ message }) => {
          stateUtils.updateMsg(state.currentChannel, message);
          render(state);
        })
        .catch((error) => {
          stateUtils.updateError(error);
          render(state);
        });
    }
  });
}

export { attachLoginHandlers, attachChatHandlers };
