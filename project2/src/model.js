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

  updateError(errorMsg) {
    state.error = errorMsg || "unknown-error";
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

  // Check if channel exist in channel list, if not don't do anything
  updateMsg(channel, newMsg) {
    if (!state.channels.includes(channel)) {
      throw new Error("channel not exist");
    };
    state.currentChannel = channel;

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
  },

  updateChannel(channelList) {
    state.channels = channelList;
  },

  updateUsers(userList) {
    state.users = userList;
  },
};

export { state, stateUtils };
