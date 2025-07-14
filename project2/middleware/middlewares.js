const sessions = require("../models/session");

function sessionChecker(req, res, next) {
  const { sid } = req.cookies;

  if (!sid || sessions.isSessionExpired(sid)) {
    if (sid) {
      sessions.deleteSession(sid);
    }
    return res.status(401).json({ error : "auth-missing" });
  }
  const username = sid ? sessions.getUsername(sid) : "";
  
  req.username = username;
  next();
}

module.exports = sessionChecker;
