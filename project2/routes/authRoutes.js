"use strict";

const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

router.get("/session",  authController.validateSession);
router.post("/login", express.json(), authController.userRegister);
router.delete("/logout", authController.logoutUser);

module.exports = router;
