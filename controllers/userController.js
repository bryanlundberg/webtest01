const Token = require('../models/Token')
const { ADMIN_ID } = require('../config')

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
  const admin = req.user.discordId === ADMIN_ID
  const someToken = await Token.findOne({ owner: req.user._id })
  console.log(someToken)
  res.render('dashboard', {
    title: 'Dashboard',
    someToken,
    admin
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

exports.refreshToken = async (req, res, next) => {
  try {
    const { tokenString } = req.params
    const token = await Token.findOneAndUpdate({ token: tokenString }, { hwid: '' })
    if (!token) throw new Error('Token not found')
    return res.status(200).json({ completed: true })
  } catch (err) {
    console.log(err)
    return res.status(404).json({ completed: false })
  }
}

exports.tokenList = async (req, res) => {
  try {
    const tokens = await Token.find({
      owner: req.user._id
    }).sort({ endDate: -1 })

    if (tokens.length <= 0) return res.json(tokens)

    for (let x = 0; x < tokens.length; x++) {
      const token = tokens[x]
      const status = token.status
      const timeLeft = token.timeLeft
      const startTime = token.startTime
      const endTime = token.endTime

      tokens[x] = {
        ...token.toJSON(),
        status,
        timeLeft,
        startTime,
        endTime
      }
    }

    res.json(tokens)
  } catch (error) {
    console.log(error)
  }
}
