"use strict";

const messages = require("../models/chat");
const channelModel = require("../models/channels");
const onlineUsers = require("../models/onlineUsers");
const path = require("path");
const fs = require("fs");

const controllers = {}

controllers.addMessage = (req, res) => {
  const sender = req.username;
  const { text } = req.body;
  const channel = req.params.channel;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "empty-message" });
  }

  const avatar = getAvatarFileName(sender);

  const newMsg = messages.addMessages(channel, { sender, text, avatar });
  res.json({ message: newMsg });
}

controllers.getMessage = (req, res) => {
  const channel = req.params.channel;
  res.json({ messages: messages.getMessages(channel) });
}

controllers.getChannelInfo = (_, res) => {
  const channelList = channelModel.getChannels();
  res.json({ channels: channelList });
}

controllers.getOnlineUsers = (_, res) => {
  res.json({ onlineUsers: onlineUsers.getOnlineUsers() });
}

controllers.addOnlineUsers = (req, res) => {
  const { username } = req.body;
  onlineUsers.addOnlineUser(username);
  res.json({ onlineUsers: onlineUsers.getOnlineUsers() });
}

function getAvatarFileName(username) {
  const avatarPath = path.join(__dirname, "../public/images", `${username}.png`);
  return fs.existsSync(avatarPath) ? `${username}.png` : "default.png";
}

module.exports = controllers;
