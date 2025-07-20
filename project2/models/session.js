const uuid = require("crypto").randomUUID;

const session = {};
const SESSION_TTL = 60 * 60 * 1000;

function addSession(username) {
  const sid = uuid();
  const now = Date.now();
  session[sid] = { 
    username,
    expiresAt: now + SESSION_TTL,
  };
  return sid;
}

function isSessionExpired(sid) {
  const data = session[sid];
  if (!data) return true;

  const now = Date.now();
  return data.expiresAt < now;
}
  
function getUsername(sid) {
  return session[sid].username;
}

function deleteSession(sid) {
  delete session[sid];
}

module.exports = {
  addSession,
  getUsername,
  deleteSession,
  isSessionExpired,
}
