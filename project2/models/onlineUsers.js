"use strict";

const onlineUsers = {}; // { "isaac": true }

function addOnlineUser(username) {
  onlineUsers.add(username);
}

function removeOnlineUser(username) {
  onlineUsers.delete(username);
}

function isUserOnline(username) {
  return onlineUsers.has(username);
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
