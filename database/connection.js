'use strict';

const mongoose = require('mongoose');
const config = require('config');

/**
 * Connect to MongoDB using MONGODB_URI (or config SERVER.DATABASE.CONNECTION_STRING).
 * Returns true when connected, or false if the URI is missing or connection fails.
 */
async function connectDatabase() {
	const connectionUrl =
		process.env.MONGODB_URI || config.get('SERVER.DATABASE.CONNECTION_STRING');

	if (!connectionUrl) {
		console.warn(
			'Database not configured: set MONGODB_URI in .env to connect to MongoDB Atlas.'
		);
		return false;
	}

	try {
		await mongoose.connect(connectionUrl);
		console.log('Database Connection Successful');
		return true;
	} catch (err) {
		console.error('Database Connection Error:', err.message);
		return false;
	}
}

module.exports = { connectDatabase };
