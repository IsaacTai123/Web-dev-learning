'use strict';

const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const gameController = require('../controllers/gameController');

router.get('/', authController.checkSessionId, gameController.showGame);
router.post('/guess', express.urlencoded({ extended: false }), authController.checkSessionId, gameController.checkGuess);
router.post('/new-game', authController.checkSessionId, gameController.newGame);

module.exports = router;