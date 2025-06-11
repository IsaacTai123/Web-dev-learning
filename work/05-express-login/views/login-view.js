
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
			<section class="login">
				<h2>Login Page</h2>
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

	loginFail: function (errorMsg) {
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
				<section class="invalid-username">
					<h2>Bad Request: ${errorMsg}</h2>
					<a href="/">Back to Home</a>
				</section>
			</body>
			</html>
		`
	}
};

module.exports = loginView;