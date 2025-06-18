'use strict';

const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

router.post('/login', express.urlencoded({ extended: false }), authController.handleLogin);
router.post('/logout', authController.handleLogout);

module.exports = router;