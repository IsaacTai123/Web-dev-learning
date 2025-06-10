const uuidv4 = require('crypto').randomUUID;

// "uuid": { name: "xxxx" }
const sessions = {};

// stored all useres data, "username": { storedWord: "" }
const users = {}

// Register user using uuid as sid
const register = (username) => {
	let sid = uuidv4();
	sessions[sid] = { name: username };

	if (!(username in users)) {
		users[username] = { storedWord: "" };
	}

	return sid;
};

const setStoredWord = (sid, data) => {
	const { name: username } = sessions[sid];
	users[username].storedWord = data;
}

const loginModel = {
	sessions,
	users,
	register,
	setStoredWord,
};

module.exports = loginModel;