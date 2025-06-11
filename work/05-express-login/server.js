
const express = require('express');
const cookieParser = require('cookie-parser');
const controllers = require('./login-controller');
const app = express();
const PORT = 3000;

app.use(cookieParser());
app.use(express.static('./public'));

app.get('/', controllers.viewProfile);
app.post('/login', express.urlencoded({ extended: false }), controllers.verifiedLogin);
app.post('/update', express.urlencoded({ extended: false }), controllers.updateProfile);
app.post('/logout', controllers.handleLogout);

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));