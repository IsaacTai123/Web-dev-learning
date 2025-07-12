import { render } from "./view";
import { state, stateUtils } from "./model";
import { attachChatHandlers, attachLoginHandlers } from "./handlers";
import { fetchSession, fetchLogout } from "./services/authService";
import { fetchRegisterOnlineUser } from "./services/userService";
import { fetchChannels } from "./services/channelService";
import { fetchChannelMessages } from "./services/messageService";
import { startPolling } from "./polling";

function chackSessionOnLoaded() {
  return fetchSession()
    .then( userInfo => {
      stateUtils.updateLoginState(userInfo.username);
      return fetchRegisterOnlineUser();
    })
    .then( ({ onlineUsers }) => {
      stateUtils.updateUsers(Object.keys(onlineUsers));
      return fetchChannels();
    })
    .then( ({ channels }) => {
      stateUtils.updateChannel(channels);
      return fetchChannelMessages();
    })
    .then( ({ messages }) => {
      stateUtils.loadExistMsg(state.currentChannel, messages);
    })
    .catch(() => {
      stateUtils.resetLoginState();
      fetchLogout();
    });
}

function startApp() {
  chackSessionOnLoaded().finally(() => {
      render(state);
      attachLoginHandlers();
      attachChatHandlers();
      startPolling();
  });
}

startApp();
