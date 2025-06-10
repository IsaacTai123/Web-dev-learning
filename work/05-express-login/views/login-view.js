
const loginView = {
	loginPage: function () {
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
				${loginView.loginForm()}
			</body>
			</html>
		`
	},

	loginForm: function () {
		return `
			<div class="login-form">
				<form action="/login" method="POST">
					<label for="username">Username: </label>
					<input type="text" id="username" name="username"/>
			
					<button type="submit">Login</button>
				</form>
			</div>
		`
	},

	loginFail: function () {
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
				<p>Status 400: Bad Request (Invalid username)</p>
				<a href="/">Back to Home</a>
			</body>
			</html>
		`
	}
};

module.exports = loginView;