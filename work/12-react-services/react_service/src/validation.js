export function validateUsername(username) {
  if (username === "dog") {
    return "Username is not a valid user";
  }
  if (!/^[a-zA-Z0-9]+$/.test(username)) {
    return "Username contains invalid characters";
  }
  return null; // valid
}

export function getMsgClass(message) {
  if (typeof message !== 'string') return "";
  return message.includes("loading") ? "msg-loading" : "msg-error";
}
