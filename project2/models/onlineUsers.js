"use strict";

const onlineUsers = {}; // { "isaac": loginTime }

function addOnlineUser(username, time) {
  if (!onlineUsers[username]) {
    onlineUsers[username] = time;
  }
}

function removeOnlineUser(username) {
  delete onlineUsers[username];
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
