const model = require('./login-model');
const loginView = require('./views/login-view');
const profileView = require('./views/profile-view');
const controllers = {};

const isValid = (sid) => {
	return model.sessions.hasOwnProperty(sid);
}

controllers.viewProfile = function (req, res) {
	// If cookie has sid redirect to data page, if not show login page
	const sid = req.cookies.sid;
	if (!sid || !isValid(sid)) {
		res.clearCookie('sid');
		res.send(loginView.loginPage());
		return;
	}

	res.send(profileView.profilePage(sid, model));
}

controllers.verifiedLogin = function (req, res) {
	const { username } = req.body;

	// username must consist of letters and numbers only, no special characters or spaces allowed
	if (!username || !/^[a-zA-Z0-9]+$/.test(username)) {
		res.status(400).send(loginView.loginFail("Invalid Username"));
		return;
	}

	if (username.toLowerCase() === "dog") {
		res.status(403).send(loginView.loginFail("user not allowed"));
	}

	const sid = model.register(username);
	if (sid) {
		res.cookie('sid', sid);
	}
	res.redirect('/');
}

controllers.handleLogout = function (req, res) {
	const { sid } = req.cookies;

	if (sid) {
		delete model.sessions[sid];
		res.clearCookie('sid');
	}

	res.redirect('/');
}

controllers.updateProfile = function (req, res) {
	const { storedWord } = req.body;
	const { sid } = req.cookies;
	const session = model.sessions[sid];

	// If session is invalid clear the client-side cookies to prevent continuously carrying an invalid session.
	if (!session) {
		res.clearCookie('sid');
	} else {
		model.setStoredWord(sid, storedWord);
	}

	res.redirect('/');
}

module.exports = controllers;