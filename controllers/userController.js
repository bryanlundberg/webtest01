const Token = require('../models/Token')

exports.home = (req, res) => {
  res.render('index', { title: 'Welcome' })
}

exports.logout = (req, res) => {
  req.logout(function (err) {
    if (err) {
      return next(err)
    }
    res.redirect('/')
  })
}

exports.dashboard = async (req, res, next) => {
  const tokens = await Token.find({
    owner: req.user._id
  }).sort({ endDate: -1 })
  res.render('dashboard', {
    title: 'Dashboard',
    tokens
  })
}

exports.pricing = (req, res, next) => {
  res.render('pricing', { title: 'Pricing' })
}

exports.version = (req, res, next) => {
  res.render('version', { title: 'Version' })
}

exports.privacyPolicy = (req, res, next) => {
  res.render('privacy-policy', { title: 'Privacy-policy' })
}

exports.tos = (req, res, next) => {
  res.render('tos', { title: 'TOS' })
}
exports.faq = (req, res, next) => {
  res.render('faq', { title: 'FAQ' })
}
