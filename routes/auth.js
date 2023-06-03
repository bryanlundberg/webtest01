const express = require('express');
const router = express.Router();
const passport = require('passport')
const { isAuthorized, isNotAuthorized } = require('../utils/auth')

router.get('/discord', isNotAuthorized, passport.authenticate('discord'));
router.get('/discord/callback', passport.authenticate('discord', {
    failureRedirect: '/'
}), (req, res) => {
    res.redirect('/dashboard');
})

module.exports = router;
