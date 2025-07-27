// stored all useres data, "username": { storedWord: "" }
const users = {}

function register(username) {
	if (!(username in users)) {
		users[username] = { storedWord: "" };
	}

	return sid;
};

function setStoredWord(username, data) {
	users[username].storedWord = data;
}

function isValidUsername(username) {
  let isValid = true;
  isValid = isValid && username.trim();
  isValid = isValid && username.match(/^[a-zA-Z0-9_]+$/);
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
	setStoredWord,
  isValidUsername,
  isAuthorizedUser
}
