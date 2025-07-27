import users from "./models/users.js";
import sessions from "./models/session.js";

function sessionChecker(req, res, next) {
  const { sid } = req.cookies;

  if (!sid) {
    return res.status(401).json({ error : "auth-missing" });
  }
  const username = sid ? sessions.getUsername(sid) : "";
  
  req.username = username;
  next();
}

function getSessionInfo(req, res) {
  res.json({ username: req.username });
};

function userRegister(req, res) {
  const { username } = req.body;
  
  if (!users.isValidUsername(username)) {
    return res.status(400).json({ error: "invalid-username" });
  }

  if (!users.isAuthorizedUser(username)) {
    return res.status(403).json({ error: "auth-insufficient" });
  }

  res.cookie("sid", sessions.addSession(username));
  res.json({ username });
}

function updateStoredWord(req, res) {
  const { storedWord } = req.body;
  const username = req.username;

  users.setStoredWord(username, storedWord);

  res.json({ storedWord });
}

function handleLogout(req, res) {
  const { sid } = req.cookies;
  const username = sid ? sessions.getUsername(sid) : "";
  if (username) {
    sessions.deleteSession(sid);
  }
  res.clearCookie("sid");
  res.json({ wasLoggedIn: !!username});
}

export default {
  sessionChecker,
  userRegister,
  updateStoredWord,
  getSessionInfo
};
