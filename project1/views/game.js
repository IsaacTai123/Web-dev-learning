const gameView = {
	gamePage: function (gameData) {
		return `
		<!DOCTYPE html>
		<html lang="en">
		<head>
			<meta charset="UTF-8">
			<meta name="viewport" content="width=device-width, initial-scale=1.0">
			<title>Word Guessing Game</title>
			<link ref="stylesheet" href="/styles.css">
			<link ref="stylesheet" href="/game.css">
		</head>
		<body>
			<h2>Make your Guess</h2>
			${gameView.logout()}
			${gameView.newGame()}
			${gameView.playArea(gameData)}
			${gameView.possibleWords(gameData)}
			${gameView.previousGuess(gameData)}
		</body>
		</html>
		`;
	},

	logout: function () {
		return `
			<section class="logout">
				<form action="/logout" method="POST">
					<button type="submit" class="logout-btn">Logout</button>
				</form>
			</section>
		`
	},

	newGame: function () {
		return `
			<section class="new-game">
				<form action="/new-game" method="POST">
					<button type="submit" class="new-game-btn">Start a New Game</button>
				</form>
			</section>
		`
	},

	playArea: function (gameData) {
		let boxes = [...gameData.secretWord].map((_, index) => {
			return `<input type="text" name="letter${index}" maxlength="1" class="letter-box"/>`
		}).join("");

		return `
		<section class="game-fields">
			<form action="/guess" method="POST">
				<span>${gameData.lastGuess.statusMsg}</span>
				${boxes}
				<button type="submit">Submit</button>
			</form>
		</section>
		`;
	},

	possibleWords: function (gameData) {
		let words = [...gameData.possibleWords].map((word) => {
			return `<span class="word-item">${word}</span>`
		}).join("");

		return `
		<section class="possible-words">
			<h3>Possible Words</h3>
			${words}
		</section>
		`;
	},

	previousGuess: function (gameData) {
		let guessed = [...gameData.previousGuesses].map((guess) => {
			return `<li class="word-item">${guess.word} - ${guess.matchCount} char matched</li>`
		}).join("");

		return `
		<section class="previous-guesses">
			<h3>Previous Guesses</h3>
			<ol>
				${guessed}
			</ol>
		</section>
		`;
	}
}

module.exports = gameView;