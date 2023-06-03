
const Token = require("../models/Token");

export const home = async (req, res) => {
  res.render('index', { title: 'WUBOT' })
}

export const logout = async (req, res) => {
    req.logout(function (err) {
      if (err) {
        return next(err);
      }
      res.redirect("/");
    });
}

export const dashboard = async (req, res, next) => {
    const tokens = await Token.find({
      owner: req.user._id
    })
    console.log(tokens)
    res.render('dashboard', { 
      title: 'WUBOT',
      tokens: tokens
    });
  }

  export const pricing = async (req, res, next) => {
    res.render('pricing', { title: 'WUBOT' });
  }

  export const status = (req, res, next) => {
    res.render('status', { title: 'WUBOT' });
  }
