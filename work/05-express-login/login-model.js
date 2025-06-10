const uuidv4 = require('crypto').randomUUID;
const users = {
	// "uuid": { name: "xxxx" }
};

// Register user using uuid as sid
const register = (username) => {
	let sid = uuidv4();
	users[sid] = { name: username }
	return sid;
};

const loginModel = {
	users,
	register,
};

module.exports = loginModel;