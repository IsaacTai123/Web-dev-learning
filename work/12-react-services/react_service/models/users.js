// stored all useres data, "username": { storedWord: "" }
const users = {}

function register(username) {
  if (!(username in users)) {
    users[username] = { storedWord: "" };
  }
};

function getStoredWord(username) {
  return users[username]?.storedWord;
}

function setStoredWord(username, data) {
  users[username].storedWord = data;
}

function isValidInput(data) {
  const VALID_PATTERN = /^[a-zA-Z0-9_]+$/;
  let isValid = true;
  isValid = isValid && data.trim();
  isValid = isValid && data.match(VALID_PATTERN);
  return isValid;
}

function isAuthorizedUser(username) {
  if (username === "dog") {
    return false;
  }
  return true;
}

export default {
  register,
  getStoredWord,
  setStoredWord,
  isValidInput,
  isAuthorizedUser
}
