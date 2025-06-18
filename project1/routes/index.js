'use strict';

const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const gameRoutes = require('./gameRoutes');

router.use('/', gameRoutes);
router.use('/', authRoutes);

module.exports = router;