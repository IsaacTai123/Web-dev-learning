import { render } from "./view";
import { state, stateUtils } from "./model";
import { attachChatHandlers, attachLoginHandlers } from "./handlers";
import { fetchSession, fetchLogout } from "./services/authService";
import { fetchOnlineUsers } from "./services/userService";
import { fetchChannels } from "./services/channelService";

function chackSessionOnLoaded() {
  return fetchSession()
    .then( userInfo => {
      stateUtils.updateLoginState(userInfo.username);
      return fetchOnlineUsers();
    })
    .then( ({ onlineUsers }) => {
      stateUtils.updateUsers(Object.keys(onlineUsers));
      return fetchChannels()
    })
    .then( ({ channels }) => stateUtils.updateChannel(channels))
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
  });
}

startApp();
