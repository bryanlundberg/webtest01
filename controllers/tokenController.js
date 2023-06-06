const Token = require("../models/Token")

export const verifyToken = async (req, res) => {
  try {
    const { tokenString, hwid } = req.params
    const tokenStatus = await Token.findOne({ token: tokenString })
    if (!tokenStatus) throw new Error('Not valid tokenString')
    if (tokenStatus.hwid === '') tokenStatus.hwid = hwid
    if (tokenStatus.hwid !== hwid) {
      return res.json({ correct: false })
    }
    await tokenStatus.save()
    console.log(tokenStatus)
    res.json({ correct: true })
  } catch (error) {
    res.status(404).json({ correct: false })
  }
}

export const changeTokenInUse = async (req, res) => {
  try {
    const { tokenString } = req.params
    const tokenStatus = await Token.findOneAndUpdate({ token: tokenString },{hwid: ''})
    if (!tokenStatus) throw new Error('Not valid tokenString')
    console.log(tokenStatus)
    res.redirect('/dashboard')
  } catch (error) {
    res.status(404).json({ correct: false })
  }
};