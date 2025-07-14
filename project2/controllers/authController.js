const sessions = require("../models/session");
const users = require("../models/users");
const onlineUsers = require("../models/onlineUsers");

const controllers = {};

controllers.getSessionInfo = (req, res) => {
  res.json({ username: req.username });
};

controllers.userRegister = (req, res) => {
  const { username } = req.body;
  
  if (!users.isValidUsername(username)) {
    return res.status(400).json({ error: "invalid-username" });
  }

  if (!users.isAuthorizedUser(username)) {
    return res.status(403).json({ error: "auth-insufficient" });
  }

  res.cookie("sid", sessions.addSession(username));
  res.json({ username, time: Date.now() });
};

controllers.logoutUser = (req, res) => {
  const { sid } = req.cookies;
  const username = sid ? sessions.getUsername(sid) : "";
  if (username) {
    sessions.deleteSession(sid);
    onlineUsers.removeOnlineUser(username);
  }
  res.clearCookie("sid");
  res.json({ wasLoggedIn: !!username});
};

module.exports = controllers;
