
const profileView = {
	profilePage: function (sid, model) {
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
				${profileView.logout()}
				${profileView.personalData(sid, model)}
			</body>
			</html>
		`
	},

	logout: function () {
		return `
			<div class="logout-form">
				<form action="/logout" method="POST">
					<button type="submit">Logout</button>
				</form>
			</div>
		`
	},

	personalData: function (sid, model) {
		const { name: username } = model.sessions[sid];
		const { storedWord } = model.users[username];

		return `
			<div class="stored-word">
				<p>User: ${username}, Stored Word: ${storedWord ? storedWord : '""'}</p>
				<form action="/update" method="POST">
					<input type="text" name="storedWord"/>
					<button type="submit">Update</button>
				</form>
			</div>
		`
	}
}

module.exports = profileView;