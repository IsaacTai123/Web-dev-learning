const state = {
  currentUser: "",
  isLoggedIn: false,
  isLoading: false,
  error: "",
  users: [],
  channels: [],
  messages: {},
  currentChannel: "general",
};

const stateUtils = {
  updateLoginState(username) {
    state.isLoggedIn = true;
    state.currentUser = username;
    state.error = "";
  },

  updateError({status = 0, error = "unknown-error"}) {
    if (status === 401) {
      stateUtils.resetLoginState();
    }
    state.error = error;
    state.isLoading = false;
  },

  resetLoginState() {
    state.isLoggedIn = false;
    state.currentUser = "";
    state.error = "";
    state.isLoading = false;
    state.currentChannel = "general";
  },

  setLoading() {
    state.error = "";
    state.isLoading = true;
  },

  // Check if channel exist in channel list, if not don't do anything
  updateMsg(channel, newMsg) {
    if (!state.channels.includes(channel)) {
      throw new Error("channel not exist");
    };

    if (!state.messages[channel]) {
      state.messages[channel] = [];
    }
    state.messages[channel].push(newMsg);
  },

  loadExistMsg(channel, messages) {
    if (!state.channels.includes(channel)) {
      throw new Error("channel not exist");
    };

    if (!Array.isArray(messages)) {
      throw new Error("Messages must be an array");
    }

    state.messages[channel] = messages;
    state.currentChannel = channel;
  },

  updateChannel(channelList) {
    state.channels = channelList;
  },

  reloadOnlineUsers(userList) {
    state.users = userList;
  },
};

export { state, stateUtils };
