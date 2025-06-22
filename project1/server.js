'use strict';

const express = require('express');
const cookieParser = require('cookie-parser');
const router = require('./routes');
const app = express();
const PORT = 3000;

app.use(cookieParser());
app.use(express.static('./public'));
app.use('/', router);

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));