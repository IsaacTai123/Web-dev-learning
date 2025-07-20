"use strict";

const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const chatRoutes = require("./chatRoutes");

router.use("/auth", authRoutes);
router.use("/", chatRoutes);

module.exports = router;
