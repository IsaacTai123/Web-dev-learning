"use strict";

const express = require('express');
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 3000;
const routes = require("./routes");

app.use(cookieParser());
app.use(express.static('public'));
app.use("/api/v1", routes);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
