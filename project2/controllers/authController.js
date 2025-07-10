const sessions = require("../models/session");
const users = require("../models/users");

const controllers = {};

controllers.validateSession = (req, res) => {
  const { sid } = req.cookies;
  const username = sid ? sessions.getUsername(sid) : "";
  if (!sid || !username) {
    return res.status(401).json({ error : "auth-missing" });
  }

  res.json({ username });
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
  res.json({ username });
};

controllers.logoutUser = (req, res) => {
  const { sid } = req.cookies;
  const username = sid ? sessions.getUsername(sid) : "";
  if (username) {
    sessions.deleteSession(sid);
  }
  res.clearCookie("sid");
  res.json({ wasLoggedIn: !!username});
};

module.exports = controllers;
