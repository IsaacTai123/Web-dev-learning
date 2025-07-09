"use strict";

const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { urlencoded } = require("express");

router.get("/session",  authController.validateSession);
router.post("/login", express.json(), authController.userRegister);

module.exports = router;
