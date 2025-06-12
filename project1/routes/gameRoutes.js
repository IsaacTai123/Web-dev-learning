const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const gameController = require('../controllers/gameController');

router.get('/', authController.checkSessionId, gameController.showGame);

module.exports = router;