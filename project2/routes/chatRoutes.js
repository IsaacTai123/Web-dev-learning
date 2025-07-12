"use strict";

const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");
const sessionChecker = require("../middleware/middlewares");

router.use("/", sessionChecker);
router.get("/channels", chatController.getChannelInfo);
router.get("/users/online", chatController.getOnlineUsers);
router.post("/users/online", express.json(), chatController.addOnlineUsers);
router.post("/channels/:channel/messages", express.json(), chatController.addMessage);
router.get("/channels/:channel/messages", express.json(), chatController.getMessage);

module.exports = router;
