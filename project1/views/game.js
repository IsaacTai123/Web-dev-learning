'use strict';

const gameView = {
	gamePage: function (user, topPlayer) {
		const gameData = user.gameData;
		return `
		<!DOCTYPE html>
		<html lang="en">
		<head>
			<meta charset="UTF-8">
			<meta name="viewport" content="width=device-width, initial-scale=1.0">
			<title>Word Guessing Game</title>
			<link rel="stylesheet" href="/styles.css">
			<link rel="stylesheet" href="/game.css">
		</head>
		<body>
			${gameView.menuBar()}
			<div class="main-layout">
				${gameView.gameRecord(user, topPlayer)}
				${gameView.playArea(gameData)}
				${gameView.colorGuide()}
			</div>
			<div class="game-panels">
				${gameView.possibleWords(gameData)}
				${gameView.previousGuess(gameData)}
			</div>
		</body>
		</html>
		`;
	},

	menuBar: function () {
		return `
			<section class="menu-bar">
				<form action="/logout" method="POST" class="menu-form">
					<button type="submit" class="logout-btn">Logout</button>
				</form>
				<form action="/new-game" method="POST" class="menu-form">
					<button type="submit" class="new-game-btn">New Game</button>
				</form>
			</section>
		`
	},

	gameRecord: function (user, topPlayer) {
		const record = user.gameRecord;
		const extraRecord = {
			leaderBoard: topPlayer ? topPlayer.username : "N/A",
			bestScoreOnBoard: topPlayer ? topPlayer.bestGuessCount : "N/A",
			currentValidGuessCount: user.gameData ? user.gameData.validGuessCount : null,
		}

		const allRecords = { ...record, ...extraRecord };

		const recordItems = [
			{ key: 'totalGame', label: 'Total Games' },
			{ key: 'gamesWon', label: 'Games Won' },
			{ key: 'bestGuessCount', label: 'Best Score' },
			{ key: 'worstGuessCount', label: 'Worst Score' },
			{ key: 'leaderBoard', label: 'Top Player' },
			{ key: 'bestScoreOnBoard', label: 'Top Score' },
			{ key: 'currentValidGuessCount', label: 'Current Count' },
		];

		const records = recordItems.map((item) => {
			const value = allRecords[item.key];
			const displayValue = value != null ? value : "N/A";

			return `
				<li class="record-item">
					<span class="stat-value">${displayValue}</span>
					<span class="stat-label">${item.label}</span>
				</li>
				`;
		}).join('');

		return `
		<section class="game-record">
			<h3>Game Record</h4>
			<ul class="records">
				${records}
			</ul>
		</section>
		`;
	},

	playArea: function (gameData) {
		const { positionCorrect = [], positionWrongPlace = [] } = gameData.lastGuess || {};
		const isWon = gameData.won;
		const wonClass = isWon ? "won" : "";
		const disabledAttr = isWon ? "disabled" : "";

		let statusClass = '';
		if (isWon) {
			statusClass = 'status-won';
		} else if (gameData.lastGuess.isValid) {
			statusClass = 'status-valid';
		} else {
			statusClass = 'status-invalid';
		}
		const isDisabled = gameData.won ? "disabled" : "";

		const boxes = [...gameData.secretWord].map((_, index) => {
			if (positionCorrect[index]) {
				return `<input type="text" name="letter${index}" maxlength="1" class="letter-box position-correct ${isWon}" ${disabledAttr}/>`
			} else if (positionWrongPlace[index]) {
				return `<input type="text" name="letter${index}" maxlength="1" class="letter-box position-wrong"/>`
			} else {
				return `<input type="text" name="letter${index}" maxlength="1" class="letter-box"/>`
			}

		}).join("");

		const lastGuess = [...gameData.lastGuess.word].map((char) => {
			return `<span class="last-guess-char">${char}</span>`
		}).join('');

		return `
		<section class="play-area">
			<form action="/guess" method="POST">
				<h2>Word Guessing Game</h2>
				<span class="status-msg ${statusClass}">${gameData.lastGuess.statusMsg}</span>
				<div class="letter-boxes">
					${boxes}
				</div>
				<div class="last-guess">
					${lastGuess}
				</div>
				<button type="submit" class="guess-btn ${isWon}" ${disabledAttr}>Submit</button>
			</form>
		</section>
		`;
	},

	colorGuide: function () {
		return `
		<section class="color-guide">
			<h3>Color Guide</h3>
			<ul>
				<li class="color-item">
					<div class="color-icon green"></div>
					<span>Correct letter in correct position</span>
				</li>
				<li class="color-item">
					<div class="color-icon yellow"></div>
					<span>Correct letter but wrong position</span>
				</li>
			</ul>
		</section>
		`;
	},

	possibleWords: function (gameData) {
		let words = [...gameData.possibleWords].map((word) => {
			return `<span class="word-item possible-word">${word}</span>`
		}).join("");

		return `
		<section class="possible-words">
			<h3>Possible Words</h3>
			<div class="words-grid">
				${words}
			</div>
		</section>
		`;
	},

	previousGuess: function (gameData) {
		let guessed = [...gameData.previousGuesses]
			.reverse()
			.map((guess) => {
				return `
					<li class="word-item previous-word">
						<span>${guess.word}</span>
						<span>${guess.matchCount} char matched</span>
					</li>
				`;
			})
			.join("");

		return `
		<section class="previous-guesses">
			<h3>Previous Guesses</h3>
			<ol class="guesses-list">
				${guessed}
			</ol>
		</section>
		`;
	}
}

module.exports = gameView;