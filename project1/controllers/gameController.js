'use strict';

const gameView = require('../views/game');
const userStore = require('../models/userStore');
const controllers = {};

controllers.showGame = function (req, res) {
	const username = req.username;
	let user = userStore.getUser(username);
	if (!user) {
		user = userStore.createNewUser(username);
	}

	res.send(gameView.gamePage(user, userStore.getTopPlayerByBestGuess()));
}

controllers.checkGuess = function (req, res) {
	const username = req.username;
	const user = userStore.getUser(username);
	const secretWord = user.gameData.secretWord;
	let guessArray = [];

	// collect all char from input fields
	for (let i = 0; i < secretWord.length; i++) {
		let char = req.body[`letter${i}`] || '';
		guessArray.push(char.toLowerCase());
	}

	const guess = guessArray.join('');
	userStore.handleGuess(guess, user);
	res.redirect('/');
}

controllers.newGame = function (req, res) {
	const username = req.username;
	let user = userStore.getUser(username);
	if (!user) { return; }
	userStore.createNewGame(username);
	res.send(gameView.gamePage(user, userStore.getTopPlayerByBestGuess()));
}


module.exports = controllers;