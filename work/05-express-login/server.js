
const express = require('express');
const cookieParser = require('cookie-parser');
const controllers = require('./login-controller');
const app = express();

app.use(cookieParser());
app.use(express.static('/public'));

app.get('/', controllers.viewProfile);
