// require("./database/connection");

// Express Server
const express = require("express");
const app = express();

// Express Setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + `/client/build/`));

// Server Listening
const PORT = process.env.PORT || 3000;
app.listen(PORT);
