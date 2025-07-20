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

const ERROR_MESSAGE_MAP = {
  "invalid-username": "Username must contain only letters, numbers, or underscores",
  "auth-insufficient": "You are not authorized to log in.",
  "auth-missing": "Authentication required. Please log in.",
  "network-error": "Network error, please try again later.",
  "empty-message": "Please type something before sending.",
  "default": "Something went wrong. Please try again.",
};

const stateUtils = {
  updateLoginState(username) {
    state.isLoggedIn = true;
    state.currentUser = username;
    state.error = "";
  },

  updateError({status = 0, error}) {
    if (status === 401) {
      stateUtils.resetLoginState();
    }

    const userFriendlyMsg = ERROR_MESSAGE_MAP[error] || ERROR_MESSAGE_MAP["default"];
    state.error = userFriendlyMsg;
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
