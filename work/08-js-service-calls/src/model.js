const state = {
  currentUser: "",
  storedWord: "",
  error: "",
  isLoggedIn: false
}

function updateState(newState) {
  Object.assign(state, newState);
}

function logout() {
  updateState({
    currentUser: "",
    storedWord: "",
    isLoggedIn: false,
    error: "",
  });
}

export { state, updateState, logout };
