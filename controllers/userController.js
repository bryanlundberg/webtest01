const Token = require("../models/Token");

export const home = (req, res) => {
  res.render('index', { title: 'Welcome' })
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
  res.render('dashboard', { 
    title: 'Dashboard',
    tokens: tokens
  });
}

export const pricing = (req, res, next) => {
  res.render('pricing', { title: 'Pricing' });
}

export const version = (req, res, next) => {
  res.render('version', { title: 'Version' });
}

export const privacyPolicy = (req, res, next) => {
  res.render('privacy-policy', { title: 'Privacy-policy' });
}

export const tos = (req, res, next) => {
  res.render('tos', { title: 'TOS' });
}
export const faq = (req, res, next) => {
  res.render('faq', { title: 'FAQ' });
}
