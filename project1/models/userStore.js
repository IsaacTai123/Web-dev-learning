const possibleWords = require('./words');
const users = {}

function getUser(username) {
	return users[username];
}

function createNewUser(username) {
	users[username] = {
		gameData: null,
		gameHistory: [],
		gameRecord: {
			totalGame: 0,
			gamesWon: 0,
			bestGuessCount: null,
			worstGuessCount: null,
		}
	};
	createNewGame(username);
	return users[username];
}

function createNewGame(username) {
	const secretWord = pickRandomWord(possibleWords);

	// Help for grading
	console.log(`New Game Start: User: "${username}", secret word "${secretWord}"`);

	const newGame = {
		secretWord,
		possibleWords,
		previousGuesses: [], // [ { word: "apple", matchCount: 2 } ]
		won: false,
		validGuessCount: 0,
		lastGuess: {
			word: "",
			status: "", // valid/invalid
		}
	};

	users[username].gameData = newGame;
}

function pickRandomWord() {
	const index = Math.floor(Math.random() * (possibleWords.length - 1));
	return possibleWords[index];
}

module.exports = {
	getUser,
	createNewUser,
	createNewGame,
}