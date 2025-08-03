import { randomUUID as uuid } from "crypto";

// "uuid": { name: "xxxx" }
const sessions = {};

function addSession(username) {
  const sid = uuid();
  sessions[sid] = { username };
  return sid;
}

function getUsername(sid) {
  return sessions[sid]?.username;
}

function deleteSession(sid) {
  delete sessions[sid];
}

export default {
  addSession,
  getUsername,
  deleteSession,
};
