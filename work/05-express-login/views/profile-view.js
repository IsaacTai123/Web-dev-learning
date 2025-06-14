
const profileView = {
	profilePage: function (sid, model) {
		return `
			<!DOCTYPE html>
			<html lang="en">
			<head>
				<meta charset="UTF-8">
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
				<link rel="stylesheet" href="/styles.css">
				<link rel="stylesheet" href="/profile.css">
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
			<section class="logout">
				<form action="/logout" method="POST">
					<button type="submit" class="logout-btn">Logout</button>
				</form>
			</section>
		`
	},

	personalData: function (sid, model) {
		const { name: username } = model.sessions[sid];
		const { storedWord } = model.users[username];

		return `
			<section class="stored-word">
				<h2>Stored Word</h2>
				<p>User: ${username}, Stored Word: ${storedWord ? storedWord : '""'}</p>
				<form action="/update" method="POST">
					<input type="text" name="storedWord" class="storedWord-input"/>
					<button type="submit" class="update-btn">Update</button>
				</form>
			</section>
		`
	}
}

module.exports = profileView;