// require("./database/connection");

// Express Server
const express = require('express');
const path = require('path');
const app = express();

// Express Setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + `/client/build/`));

// Handle static routing
app.get('*', (req, res) => res.sendFile(path.resolve('client', 'build', 'index.html')));

// Server Listening
const PORT = process.env.PORT || 3000;
app.listen(PORT);
