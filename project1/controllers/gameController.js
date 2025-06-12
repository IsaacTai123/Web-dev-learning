const gameView = require('../views/game');
const controllers = {};

controllers.showGame = function (req, res) {
	const username = req.username;
	res.send(gameView.gamePage());
}

module.exports = controllers;