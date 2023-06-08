const Token = require('../models/Token')
const fetch = require('node-fetch')
const urlRaw = 'https://waruniversebot.com/package.json'

exports.verifyToken = async (req, res) => {
  try {
    const { tokenString, hwid } = req.params
    const tokenStatus = await Token.findOne({ token: tokenString })
    if (!tokenStatus) throw new Error('Not valid tokenString')
    if (tokenStatus.hwid === '') tokenStatus.hwid = hwid
    const date = Date.now()
    const validity = tokenStatus.endDate
    if (tokenStatus.hwid !== hwid || date >= validity) {
      return res.json({ correct: false })
    }
    await tokenStatus.save()
    console.log(tokenStatus)
    res.json({ correct: true })
  } catch (error) {
    res.status(404).json({ correct: false })
  }
}

exports.changeTokenInUse = async (req, res) => {
  try {
    const { tokenString } = req.params
    const tokenStatus = await Token.findOneAndUpdate({ token: tokenString }, { hwid: '' })
    if (!tokenStatus) throw new Error('Not valid tokenString')
    console.log(tokenStatus)
    res.redirect('/dashboard')
  } catch (error) {
    res.status(404).json({ correct: false })
  }
}

exports.verifyVersion = async (req, res) => {
  try {
    const { version } = req.params
    const requestCurrentVersion = await fetch(urlRaw, { method: 'POST' })
    const currentVersion = await requestCurrentVersion.json()
    if (!currentVersion.versions.includes(version)) throw new Error('Version is not correct')
    res.status(200).json({ correct: true })
  } catch (error) {
    res.status(404).json({ correct: false })
  }
}
