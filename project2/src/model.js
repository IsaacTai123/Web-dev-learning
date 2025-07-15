const state = {
  currentUser: "",
  isLoggedIn: false,
  isLoading: false,
  loadingMsg: "",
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
  },

  resetLoginState() {
    state.isLoggedIn = false;
    state.currentUser = "";
    state.error = "";
    state.currentChannel = "general";
  },

  setLoading(msg = "loading...") {
    state.error = "";
    state.isLoading = true;
    state.loadingMsg = msg;
  },

  clearLoading() {
    state.isLoading = false;
    state.loadingMsg = "";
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

  loadOnlineUsers(userList) {
    state.users = userList;
  },
};

export { state, stateUtils };
