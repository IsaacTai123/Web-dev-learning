'use strict';

const loginView = require('../views/login');
const sessionModel = require('../models/sessionStore');
const controllers = {};

const isValid = (sid) => {
	return sessionModel.sessionStore.hasOwnProperty(sid);
}

// sid checks is require for lots of action so convert it to middleware function
// avoid repeating logic
controllers.checkSessionId = function (req, res, next) {
	// If cookie has sid redirect to data page, if not show login page
	const sid = req.cookies.sid;
	if (!sid || !isValid(sid)) {
		res.clearCookie('sid');
		res.send(loginView.loginPage());
		return;
	}

	req.username = sessionModel.sessionStore[sid];
	next();
}

controllers.handleLogin = function (req, res) {
	const { username } = req.body;

	// Verify format
	// username must consist of letters and numbers only, no special characters or spaces allowed
	if (!username || !/^[a-zA-Z0-9]+$/.test(username)) {
		res.status(400).send(loginView.loginPage("Invalid Username"));
		return;
	}

	if (username.toLowerCase() === "dog") {
		res.status(403).send(loginView.loginPage("\"dog\" is not granted access."));
	}

	// Store data
	const sid = sessionModel.registerSession(username);
	if (sid) {
		res.cookie('sid', sid);
	}
	res.redirect('/');
}

controllers.handleLogout = function (req, res) {
	const { sid } = req.cookies;

	if (sid) {
		delete sessionModel.sessionStore[sid];
		res.clearCookie('sid');
	}

	res.redirect('/');
}

module.exports = controllers;