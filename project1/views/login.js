'use strict';

const loginView = {
	loginPage: function (errorMsg) {
		return `
			<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<link rel="stylesheet" href="/styles.css">
				<link rel="stylesheet" href="/login.css">
				<title>Document</title>
			</head>
			<body>
				${loginView.loginForm(errorMsg)}
			</body>
			</html>
		`
	},

	loginForm: function (errorMsg = '') {
		const pElement = `<p class="errorMsg">${errorMsg}</p>`;
		return `
			<section class="login">
				<h2>Login Page</h2>
				${errorMsg ? pElement : ''}
				<form action="/login" method="POST">
					<label for="username">Username: </label>
					<input type="text" id="username" name="username" class="login-input"/>
					<div class="btn-row">
						<button type="submit" class="login-btn">Login</button>
					</div>
				</form>
			</section>
		`
	},
};

module.exports = loginView;