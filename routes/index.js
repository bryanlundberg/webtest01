const express = require('express');
const router = express.Router();
const passport = require('passport')
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'WUBOT' });
});

router.get('/login', passport.authenticate('discord'))
router.get('/dashboard', function(req, res, next) {
  res.render('dashboard', { title: 'WUBOT' });
});
router.get('/pricing', function(req, res, next) {
  res.render('pricing', { title: 'WUBOT' });
});
router.get('/logout', function(req, res, next) {
  res.render('dashboard', { title: 'WUBOT' });
});
router.get('/status', function(req, res, next) {
  res.render('status', { title: 'WUBOT' });
});
router.get('/auth/discord', passport.authenticate('discord'));
router.get('/auth/discord/callback', passport.authenticate('discord', {
    failureRedirect: '/'
}), function(req, res) {
    console.log(req.user.discordId, req.user.username, req.user.guilds)
    res.redirect('/dashboard');
});

module.exports = router;
