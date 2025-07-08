const { session } = require("../models/session");

const controllers = {};

controllers.validateSession = (req, res) => {
  const { sid } = req.cookies;
  const username = sid ? session.getSessionUser(sid) : "";
  if (!sid || !username) {
    return res.status(401).json({ error : "auth-missing" });
  }

  res.json({ username });
}

module.exports = controllers;
