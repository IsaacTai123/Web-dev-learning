"use strict";
// structure:
// {
//   general: [
//     { sender: "", text: "", time: "", avatar: "" }
//   ],
// }
const messages = {};

function getMessages(channel) {
  return messages[channel] || [];
}

function addMessages(channel, { sender, text, avatar }) {
  if (!messages[channel]) {
    messages[channel] = [];
  }
  const newMsg = { sender, text, avatar, time: Date.now() };
  messages[channel].push(newMsg);
  return newMsg;
}

module.exports = {
  getMessages,
  addMessages,
}
