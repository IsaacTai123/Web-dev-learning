'use strict';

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
	const user = users[username];
	if (!Array.isArray(possibleWords)) {
		console.warn('possibleWords is not an array. Attempting to convert...');
		return;
	}

	const secretWord = pickRandomWord(possibleWords);

	// Help for grading
	console.log(`New Game Start: User: "${username}", secret word "${secretWord}"`);

	const newGame = {
		secretWord,
		possibleWords: possibleWords.map(w => w.toLowerCase()),
		previousGuesses: [], // [ { word: "apple", matchCount: 2 } ]
		won: false,
		validGuessCount: 0,
		lastGuess: {
			word: "",
			isValid: null,
			statusMsg: "",
			positionCorrect: [],
			positionWrongPlace: [],
		}
	};

	user.gameData = newGame;
	user.gameRecord.totalGame++;
}

function recordCurrentGame(user) {
	const game = user.gameData;
	if (!game) return;

	user.gameHistory.push({
		secretWord: game.secretWord,
		validGuessCount: game.validGuessCount,
		won: game.won,
	});

	const record = user.gameRecord;

	if (game.won) {
		record.gamesWon++;
	}

	if (
		game.won && (
			record.bestGuessCount === null ||
			game.validGuessCount < record.bestGuessCount
		)
	) {
		record.bestGuessCount = game.validGuessCount;
	}

	if (
		game.won && (
			record.worstGuessCount === null ||
			game.worstGuessCount > record.worstGuessCount
		)
	) {
		record.worstGuessCount = game.validGuessCount;
	}
}

function pickRandomWord() {
	const index = Math.floor(Math.random() * (possibleWords.length - 1));
	return possibleWords[index];
}

function updatePreviousGuesses(user, guess, matchCount) {
	if (!user || !user.gameData) return;
	const game = user.gameData;

	// Remove guess from possible words to prevent user misunderstand
	const index = game.possibleWords.indexOf(guess);
	if (index !== -1) {
		game.possibleWords.splice(index, 1);
	}

	game.previousGuesses.push({
		word: guess,
		matchCount: matchCount,
	})

	game.validGuessCount++;
}

function setLastGuess(
	user, guess, isValid,
	statusMsg = "",
	positionCorrect = [],
	positionWrongPlace = []
) {
	if (!user || !user.gameData) return;
	user.gameData.lastGuess = {
		word: guess,
		isValid,
		statusMsg,
		positionCorrect,
		positionWrongPlace,
	};
}

function checkCorrect(guess, secretWord) {
	const secretArr = [...secretWord.toLowerCase()];
	const guessArr = [...guess.toLowerCase()];
	const matched = Array(secretArr.length).fill(false); // Tracks matched characters to avoid double-counting
	const positionCorrect = Array(secretArr.length).fill(false); // Flags correct-position letters for coloring (green)
	const positionWrongPlace = Array(secretArr.length).fill(false); // Flags wrong-position matched letters (yellow)
	let matchCount = 0;

	// Find exact match in both value and position - green
	for (let i = 0; i < guessArr.length; i++) {
		if (guessArr[i] === secretArr[i]) {
			matchCount++;
			matched[i] = true;
			positionCorrect[i] = true;
		}
	}

	// Find matched char exist in the secret word but are in the wrong position - yellow
	for (let i = 0; i < guessArr.length; i++) {
		if (positionCorrect[i]) continue;

		for (let j = 0; j < secretArr.length; j++) {
			if (!matched[j] && guessArr[i] === secretArr[j]) {
				matchCount++;
				matched[j] = true;
				positionWrongPlace[i] = true;
				break;
			}
		}
	}

	const isCorrectGuess = positionCorrect.every(Boolean);

	return { isCorrectGuess, matchCount, positionCorrect, positionWrongPlace };
}

function handleGuess(guess, user) {
	if (!guess || !user || !user.gameData) return;
	const game = user.gameData;
	const possibleWords = game.possibleWords;
	const previousGuesses = game.previousGuesses;

	if (game.won) {
		return;
	}

	// Valid Guess
	if (possibleWords.includes(guess) && !previousGuesses.includes(guess)) {
		const { isCorrectGuess, matchCount, positionCorrect, positionWrongPlace } = checkCorrect(guess, game.secretWord);
		updatePreviousGuesses(user, guess, matchCount);

		const message = isCorrectGuess ? "Congratulation! You Won!" : "Incorrect Guess, Try again";
		setLastGuess(user, guess, true, message, positionCorrect, positionWrongPlace);

		if (isCorrectGuess) {
			game.won = true;
			recordCurrentGame(user);
		}

		console.log(JSON.stringify(user, null, 2));
		return true;
	}

	setLastGuess(user, guess, false, "Invalid guess. Please use a word from the possible words list.");
	console.log(JSON.stringify(user, null, 2));
	return false;
}

function getTopPlayerByBestGuess() {
	let topPlayer = null;
	let bestGuess = Infinity;

	for (const username in users) {
		const user = users[username];
		const record = user.gameRecord;

		if (
			record.bestGuessCount !== null &&
			record.bestGuessCount < bestGuess
		) {
			bestGuess = record.bestGuessCount;
			topPlayer = {
				username,
				bestGuessCount: record.bestGuessCount,
			};
		}
	}

	return topPlayer;
}

module.exports = {
	getUser,
	createNewUser,
	createNewGame,
	handleGuess,
	getTopPlayerByBestGuess,
}