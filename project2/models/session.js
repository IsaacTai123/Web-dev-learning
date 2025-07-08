const uuid = require("crypto").randomUUID;

const session = {};

function addSession(username) {
  const sid = uuid();
  session[sid] = { username };
  return sid;
}
  
function getUsername(sid) {
  return session[sid]?.username;
}

function deleteSession(sid) {
  delete session[sid];
}

module.exports = {
  addSession,
  getUsername,
  deleteSession,
}
