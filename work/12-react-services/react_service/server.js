import express from "express";
import cookieParser from "cookie-parser";
import controller from "./controller.js";

const app = express();
const PORT = 3000;
const path = "/api/v1";

app.use(cookieParser());
app.use(express.json());
app.use(express.static("./dist"));

app.get(`${path}/auth/session`, controller.sessionChecker, controller.getSessionInfo);
app.post(`${path}/auth/session`, controller.userRegister);
app.delete(`${path}/auth/session`, controller.handleLogout);

app.get(`${path}/user/profile`, controller.sessionChecker, controller.getStoredWord);
app.post(`${path}/user/profile`, controller.sessionChecker, controller.updateStoredWord);

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
