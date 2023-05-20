const express = require('express');
const router = express.Router();
const passport = require('passport')
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'WUBOT' });
});

router.get('/login', passport.authenticate('discord'))

router.get('/auth/discord', passport.authenticate('discord'));
router.get('/auth/discord/callback', passport.authenticate('discord', {
    failureRedirect: '/'
}), function(req, res) {
    console.log(req.user.discordId, req.user.username, req.user.guilds)
    res.send({
      discordId: req.user.discordId, 
      discordUsername: req.user.username, 
      discordGuilds: req.user.guilds
    }) // Successful auth
});

module.exports = router;
