const gameView = require('../views/game');
const userStore = require('../models/userStore');
const controllers = {};

controllers.showGame = function (req, res) {
	const username = req.username;
	let user = userStore.getUser(username);
	if (!user) {
		user = userStore.createNewUser(username);
	}

	res.send(gameView.gamePage(user.gameData));
}

module.exports = controllers;