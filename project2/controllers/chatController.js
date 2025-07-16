"use strict";

const messages = require("../models/chat");
const channelModel = require("../models/channels");
const onlineUsers = require("../models/onlineUsers");

const controllers = {}

controllers.addMessage = (req, res) => {
  const sender = req.username;
  const { text } = req.body;
  const channel = req.params.channel;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "empty-message" });
  }

  const newMsg = messages.addMessages(channel, { sender, text });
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

module.exports = controllers;
