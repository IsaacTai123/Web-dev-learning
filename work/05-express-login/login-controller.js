const model = require('./login-model');
const view = require('./views/login-view')
const controllers = {};

const isValid = (sid) => {
	return model.users.hasOwnProperty(sid);
}

controllers.viewProfile = function (req, res) {
	// If cookie has sid redirect to data page, if not show login page
	const sid = req.cookies.sid;
	if (!sid && !isValid(sid)) {
		res.clearCookie('sid');
		res.send(view.loginPage());
	}

	const { username } = model.users[sid];
	res.send(view.profilePage(username));
}

controllers.verifiedLogin = function (req, res) {
	const { username } = req.body;

	// username must consist of letters and numbers only, no special characters or spaces allowed
	if (!username || username.toLowerCase() === "dog" || !/^[a-zA-Z0-9]+$/.test(username)) {
		res.status(400).send(view.loginFail());
		return;
	}

	const sid = model.register(username);
	if (sid) {
		res.cookie('sid', sid);
	}
	res.redirect('/');
}

module.exports = controllers;