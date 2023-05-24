const express = require('express');
const router = express.Router();
const passport = require('passport')
const { isAuthorized, isNotAuthorized } = require('../utils/auth')
const Token = require("../models/Token");

router.get('/', (req, res, next) => {
  res.render('index', { title: 'WUBOT' });
});

router.get('/logout', (req, res) => {
  req.logout(function (err) {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
})

router.get('/dashboard', isAuthorized, async (req, res, next) => {
  const tokens = await Token.find({
    owner: req.user._id
  })
  console.log(tokens)
  res.render('dashboard', { 
    title: 'WUBOT',
    tokens: tokens
  });
});
router.get('/pricing', (req, res, next) => {
  res.render('pricing', { title: 'WUBOT' });
});

router.get('/status', (req, res, next) => {
  res.render('status', { title: 'WUBOT' });
});

router.get('/auth/discord', isNotAuthorized, passport.authenticate('discord'));
router.get('/auth/discord/callback', passport.authenticate('discord', {
    failureRedirect: '/'
}), (req, res) => {
    res.redirect('/dashboard');
})

module.exports = router;
