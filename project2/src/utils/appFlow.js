import { state, stateUtils } from "../model";
import { startPolling, stopPolling } from "./polling";
import { fetchChannelMessages } from "../services/messageService";
import { fetchChannels } from "../services/channelService";
import { fetchRegisterOnlineUser, fetchOnlineUsers } from "../services/userService"
import { render, renderMessages, renderOnlineUsers  } from "../view";

export function initSessionWithRegister(username) {
  stateUtils.updateLoginState(username);
  
  return withLoading("loading online users and messages...", () => 
    fetchRegisterOnlineUser(username)
      .then(syncAllFromServer)
      .then(() => startMessageUserPolling())
  );
}

export function initSession(username) {
  stateUtils.updateLoginState(username);
  
  return withLoading("loading online users and messages...", () => 
      syncAllFromServer()
      .then(() => startMessageUserPolling())
  );
}

export function handleLogoutFlow(error, reload = false) {
  stateUtils.resetLoginState();
  if (!reload && error) {
    stateUtils.updateError(error);
  }
  stopPolling();
}

export function syncMsgsOnlineUsers(channel = "general") {
  return fetchChannelMessages(channel)
    .then( ({ messages }) => {
      stateUtils.loadExistMsg(channel, messages);
      return fetchOnlineUsers();
    })
    .then( ({ onlineUsers }) => {
      stateUtils.loadOnlineUsers(Object.keys(onlineUsers));
      return Promise.resolve();
    })
}

function syncAllFromServer() {
  return fetchChannels()
    .then( ({ channels }) => {
      stateUtils.updateChannel(channels);
    })
    .then(syncMsgsOnlineUsers);
}

export function startMessageUserPolling(channel) {
  startPolling( () => syncMsgsOnlineUsers(channel), {
    onSuccess: () => {
      renderOnlineUsers(state);
      renderMessages(state);
    },
    onError: (error) => {
      if (error.status === 401) {
        handleLogoutFlow(error);
      } else {
        stateUtils.updateError(error);
      }
      render(state);
    }
  })
}

export function withLoading(msg, promiseFn) {
  startLoading(msg);

  return promiseFn()
    .finally(() => stopLoading());
}

function startLoading(msg) {
  stateUtils.setLoading(msg);
  render(state);
}

function stopLoading() {
  stateUtils.clearLoading();
  render(state);
}
