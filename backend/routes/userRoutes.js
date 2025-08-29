const express = require('express');
const router = express.Router();
const User = require('../models/users');
const { handleSignup } = require('../controller/handleSignup');
const { handleLogin } = require('../controller/handleLogin');
const { googleAuthHandler } = require('../controller/googleAuthHandler');


// signup data to db
router.post('/signup', handleSignup);


// login data to db
router.post('/login', handleLogin);

// google auth
router.post("/auth/google", googleAuthHandler);



module.exports = router;