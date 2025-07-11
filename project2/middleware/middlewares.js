const sessions = require("../models/session");

function sessionChecker(req, res, next) {
  const { sid } = req.cookies;
  const username = sid ? sessions.getUsername(sid) : "";

  if (!sid || !username) {
    return res.status(401).json({ error : "auth-missing" });
  }
  
  req.username = username;
  next();
}

module.exports = sessionChecker;
