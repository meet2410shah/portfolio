require('dotenv').config();

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

const { connectDatabase } = require('./database/connection');
const authRoutes = require('./routes/auth');

const app = express();
app.set('trust proxy', 1);

// Express Setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API Routes
app.get('/api/health', (req, res) => {
	res.json({
		ok: true,
		database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
	});
});
app.use('/api/auth', authRoutes);

// Static React Frontend
const clientBuildPath = path.join(__dirname, 'client', 'build');
app.use(express.static(clientBuildPath));

app.get('*', (req, res) =>
	res.sendFile(path.join(clientBuildPath, 'index.html'))
);

// Server Listening
const PORT = process.env.PORT || 3000;
connectDatabase().finally(() => {
	app.listen(PORT, () => {
		console.log(`Server listening on http://localhost:${PORT}`);
	});
});
