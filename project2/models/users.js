const users = {};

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

module.exports = {
  isValidUsername,
  isAuthorizedUser,
}
