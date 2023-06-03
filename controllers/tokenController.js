const Token = require("../models/Token")

export const verifyToken = async (req, res) => {
  try {
    const { tokenString } = req.params
    const tokenStatus = await Token.findOne({token: tokenString})
    if (!tokenStatus) throw new Error('Not valid tokenString')
    res.json({status: tokenStatus.status})
  } catch (error) {
    res.json({status: false})
  }
};