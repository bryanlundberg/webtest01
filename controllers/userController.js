
const Token = require("../models/Token");

export const home = (req, res) => {
  res.render('index', { title: 'WUBOT' })
}

export const logout = (req, res) => {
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
    }).sort({endDate: -1})
    console.log(tokens)
    res.render('dashboard', { 
      title: 'WUBOT',
      tokens: tokens
    });
  }

  export const pricing = (req, res, next) => {
    res.render('pricing', { title: 'WUBOT' });
  }

  export const version = (req, res, next) => {
    res.render('version', { title: 'WUBOT' });
  }

  export const privacyPolicy = (req, res, next) => {
    res.render('privacy-policy', { title: 'WUBOT' });
  }

  export const tos = (req, res, next) => {
    res.render('tos', { title: 'WUBOT' });
  }
