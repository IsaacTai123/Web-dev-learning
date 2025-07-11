"use strict";

const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const sessionChecker = require("../middleware/middlewares");

router.get("/session", sessionChecker, authController.getSessionInfo);
router.post("/session", express.json(), authController.userRegister);
router.delete("/session", authController.logoutUser);

module.exports = router;
