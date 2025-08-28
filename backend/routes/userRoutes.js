const express = require('express');
const router = express.Router();
const User = require('../models/users');
const { handleSignup } = require('../controller/handleSignup');
const { handleLogin } = require('../controller/handleLogin');


// signup data to db
router.post('/signup', handleSignup);


// login data to db
router.post('/login', handleLogin);



module.exports = router;