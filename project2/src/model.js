const state = {
  currentUser: "",
  isLoggedIn: false,
  isLoading: false,
  error: "",
  users: [],
  channels: [],
  messages: {},
  currentChannel: "",
};

const stateUtils = {
  updateLoginState(username) {
    state.isLoggedIn = true;
    state.currentUser = username;
    state.error = "";
  },

  updateError(errorMsg) {
    state.error = errorMsg;
    state.isLoading = false;
  },

  resetLoginState() {
    state.isLoggedIn = false;
    state.currentUser = "";
    state.error = "";
  },

  isLoading() {
    state.error = "";
    state.isLoading = true;
  },

  updateMsg(channel, newMsg) {
    state.currentChannel = channel;
    state.messages[channel]?.push(newMsg);
  },

  updateChannel(channelList) {
    state.channels = channelList;
  },

  updateUsers(userList) {
    state.users = userList;
  },
};

export { state, stateUtils };
