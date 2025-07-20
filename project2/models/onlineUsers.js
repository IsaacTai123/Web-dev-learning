"use strict";

 // This logic depends on the server-side session store to properly handle expiration.
 // If a client's sid becomes invalid (e.g., due to cookie loss, tab closure, or expiration),
 // but the server does not clean up the session,
 // then that user will remain in onlineUsers indefinitely.
const onlineUsers = {}; // { "isaac": sessionCount }

function addOnlineUser(username) {
  if (!onlineUsers[username]) {
    onlineUsers[username] = 1;
  } else {
    onlineUsers[username] += 1;
  }
}

function removeOnlineUser(username) {
  if (!onlineUsers[username]) return;

  onlineUsers[username] -= 1;
  if (onlineUsers[username] <= 0) {
    delete onlineUsers[username];
  }
}

function isUserOnline(username) {
  return !!onlineUsers[username];
}

function getOnlineUsers() {
  return onlineUsers;
}

module.exports = {
  addOnlineUser,
  removeOnlineUser,
  isUserOnline,
  getOnlineUsers,
};
