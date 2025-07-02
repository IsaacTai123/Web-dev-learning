const state = {
  currentUser: "",
  storedWord: "",
  error: "",
  info: "",
  isLoggedIn: false,
  isLoading: false,
}

function updateState(newState) {
  Object.assign(state, newState);
}

function clearAll() {
  updateState({
    currentUser: "",
    storedWord: "",
    isLoggedIn: false,
    isLoading: false,
    error: "",
    info: "",
  });
}

function setWaiting(infoMsg = "Processing...") {
  updateState({
    isLoading: true,
    info: infoMsg,
    error: "",
  });
}

function setError(errorMsg) {
  updateState({
    isLoading: false,
    info: "",
    error: errorMsg,
  });
}

function clearStatus() {
  updateState({
    isLoading: false,
    info: "",
    error: "",
  });
}

export { state, updateState, clearAll, setWaiting, setError, clearStatus };
