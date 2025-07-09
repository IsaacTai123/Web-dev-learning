const state = {
  currentUser: "",
  isLoggedIn: false,
  isLoading: false,
  error: "",
  users: [],
  messages: [],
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
  }

};

export { state, stateUtils };
