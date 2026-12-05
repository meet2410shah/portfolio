'use strict';

const router = require('express').Router();
const { register, login, me, logout } = require('../controller/auth/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', me);
router.post('/logout', logout);

module.exports = router;
