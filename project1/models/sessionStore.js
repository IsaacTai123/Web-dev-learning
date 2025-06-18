'use strict';

const uuidv4 = require('crypto').randomUUID;

const sessionStore = {};

// Register user using uuid as sid
function registerSession(username) {
	const sid = uuidv4();
	sessionStore[sid] = username;
	return sid;
}

module.exports = {
	sessionStore,
	registerSession,
};