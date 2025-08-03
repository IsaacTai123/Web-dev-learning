import users from "./models/users.js";
import sessions from "./models/session.js";

function sessionChecker(req, res, next) {
  const { sid } = req.cookies;
  const username = sessions.getUsername(sid);

  if (!username) {
    res.clearCookie("sid");
    return res.status(403).json({ error: "auth-missing" });
  }

  req.username = username;
  next();
}

function getSessionInfo(req, res) {
  res.json({ username: req.username });
};

function userRegister(req, res) {
  const { username } = req.body;
  
  if (!users.isValidInput(username)) {
    return res.status(400).json({ error: "invalid-username" });
  }

  if (!users.isAuthorizedUser(username)) {
    return res.status(403).json({ error: "auth-insufficient" });
  }

  users.register(username);
  res.cookie("sid", sessions.addSession(username));
  res.json({ username });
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

function updateStoredWord(req, res) {
  const { storedWord } = req.body;
  const username = req.username;

  if (!users.isValidInput(storedWord)) {
    return res.status(400).json({ error: "invalid-word" });
  }
  users.setStoredWord(username, storedWord);
  res.json({ storedWord });
}

function getStoredWord(req, res) {
  const username = req.username;
  res.json({ storedWord: users.getStoredWord(username)});
}

export default {
  sessionChecker,
  userRegister,
  getSessionInfo,
  handleLogout,
  updateStoredWord,
  getStoredWord
};
