'use strict';

const bcrypt = require('bcryptjs');
const config = require('config');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const Account = require('../../models/account');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AUTH_COOKIE = 'AuthToken';

function getAuthConfig() {
	const secret = process.env.JWT_SECRET || config.get('COOKIES.SECRET_KEY');
	const durationMs = Number(config.get('COOKIES.DURATION')) || 3000000;
	return { secret, durationMs };
}

function ensureDbConnected(res) {
	if (mongoose.connection.readyState !== 1) {
		res.status(503).json({
			error: 'Database is not connected. Set MONGODB_URI in .env and restart the server.',
		});
		return false;
	}
	return true;
}

function serializeAccount(account) {
	return {
		id: account._id,
		name: account.name,
		email: account.email,
	};
}

function sendAuthResponse(res, statusCode, account) {
	const { secret, durationMs } = getAuthConfig();
	if (!secret) {
		return res.status(500).json({ error: 'Server auth secret is not configured.' });
	}

	const user = serializeAccount(account);
	const expiresInSec = Math.max(60, Math.floor(durationMs / 1000));
	const token = jwt.sign({ user }, secret, { expiresIn: expiresInSec });

	res.cookie(AUTH_COOKIE, token, {
		maxAge: durationMs,
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
	});

	return res.status(statusCode).json({ user });
}

/**
 * Register a new developer community account in MongoDB.
 */
async function register(req, res) {
	if (!ensureDbConnected(res)) {
		return;
	}

	const { name, email, password } = req.body || {};
	const cleanName = typeof name === 'string' ? name.trim() : '';
	const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

	if (!cleanName || cleanName.length > 100) {
		return res.status(400).json({ error: 'Please enter a valid full name.' });
	}
	if (!EMAIL_RE.test(cleanEmail)) {
		return res.status(400).json({ error: 'Please enter a valid email address.' });
	}
	if (typeof password !== 'string' || password.length < 6) {
		return res
			.status(400)
			.json({ error: 'Password must be at least 6 characters long.' });
	}

	try {
		const existing = await Account.findOne({ email: cleanEmail }).lean();
		if (existing) {
			return res
				.status(409)
				.json({ error: 'An account with this email already exists.' });
		}

		const passwordHash = await bcrypt.hash(password, 10);
		const account = await Account.create({
			name: cleanName,
			email: cleanEmail,
			passwordHash,
		});

		return sendAuthResponse(res, 201, account);
	} catch (err) {
		if (err && err.code === 11000) {
			return res
				.status(409)
				.json({ error: 'An account with this email already exists.' });
		}
		console.error('Register error:', err);
		return res.status(500).json({ error: 'Could not register account.' });
	}
}

/**
 * Authenticate an existing account by email and password.
 */
async function login(req, res) {
	if (!ensureDbConnected(res)) {
		return;
	}

	const { email, password } = req.body || {};
	const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

	if (!EMAIL_RE.test(cleanEmail) || typeof password !== 'string' || !password) {
		return res
			.status(400)
			.json({ error: 'Please provide both a valid email and password.' });
	}

	try {
		const account = await Account.findOne({ email: cleanEmail }).select(
			'+passwordHash'
		);
		if (!account) {
			return res.status(401).json({ error: 'Invalid email or password.' });
		}

		const isMatch = await bcrypt.compare(password, account.passwordHash);
		if (!isMatch) {
			return res.status(401).json({ error: 'Invalid email or password.' });
		}

		return sendAuthResponse(res, 200, account);
	} catch (err) {
		console.error('Login error:', err);
		return res.status(500).json({ error: 'Could not sign in.' });
	}
}

/**
 * Return the currently signed-in account from the AuthToken cookie.
 */
function me(req, res) {
	const token = req.cookies && req.cookies[AUTH_COOKIE];
	if (!token) {
		return res.status(401).json({ error: 'Not authenticated.' });
	}

	const { secret } = getAuthConfig();
	if (!secret) {
		return res.status(500).json({ error: 'Server auth secret is not configured.' });
	}

	try {
		const payload = jwt.verify(token, secret);
		return res.json({ user: payload.user });
	} catch {
		return res.status(401).json({ error: 'Session expired or invalid.' });
	}
}

/**
 * Clear the AuthToken session cookie.
 */
function logout(req, res) {
	res.clearCookie(AUTH_COOKIE, {
		httpOnly: true,
		sameSite: 'lax',
		secure: process.env.NODE_ENV === 'production',
	});
	return res.json({ ok: true });
}

module.exports = { register, login, me, logout };
