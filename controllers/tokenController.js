const Token = require("../models/Token")

export const verifyToken = async (req, res) => {
  try {
    const { tokenString } = req.params
    const tokenStatus = await Token.findOne({token: tokenString})
    if (!tokenStatus) throw new Error('Not valid tokenString')
    console.log(tokenStatus.status)
    res.json({ token: tokenStatus.status })
  } catch (error) {
    res.status(404).json({ token: false });
  }
};