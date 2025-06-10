const users = require('./login-model');
const view = require('./login-view')
const controllers = {};

const isValid = (sid) => {
	return users.hasOwnProperty(sid);
}

controllers.viewProfile = function (req, res) {
	// TODO: If cookie has sid redirect to data page, if not show login page
	const sid = req.cookies.sid;
	if (!sid && !isValid(sid)) {
		res.clearCookie('sid');
		res.redirect('/login');
	}

	const { username } = users[sid];
	view.profilePage(username);
}

controllers.viewLogin = function (req, res) {

}