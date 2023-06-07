const fetch = require('node-fetch')
const Token = require('../models/Token')
const User = require('../models/User')
const { PAYPAL_API, PAYPAL_CLIENT_ID, PAYPAL_SECRET_KEY, HOST } = require('../config')
const randomstring = require('randomstring')

async function generateToken () {
  // format the body
  const params = new URLSearchParams()
  params.append('grant_type', 'client_credentials')
  // Generate an access token
  const reqToken = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: 'POST',
    body: params,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET_KEY}`).toString('base64')}`
    }
  })
  const data = await reqToken.json()
  return data.access_token
}

exports.createOrder = async (req, res) => {
  try {
    const order = {
      intent: 'CAPTURE',
      purchase_units: [
        {
          amount: {
            currency_code: 'USD',
            value: '5.00'
          }
        }
      ],
      application_context: {
        brand_name: 'wubot.com',
        landing_page: 'NO_PREFERENCE',
        user_action: 'PAY_NOW',
        return_url: `${HOST}/payment/capture-order`,
        cancel_url: `${HOST}/payment/cancel-payment`
      }
    }
    const accessToken = await generateToken()
    // make a request
    const response = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
      method: 'POST',
      body: JSON.stringify(order),
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      }
    })
    const responseData = await response.json()
    res.json(responseData)
  } catch (error) {
    console.log(error.message)
    return res.status(500).json('Something goes wrong')
  }
}

exports.captureOrder = async (req, res) => {
  try {
    const { token } = req.query
    const accessToken = await generateToken()
    // make a request
    await fetch(`${PAYPAL_API}/v2/checkout/orders/${token}/capture`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`
      }
    })
    const startTime = Date.now()
    const endTime = startTime + (30 * 24 * 60 * 60 * 1000)
    const tokenLicense = await randomstring.generate(100)
    await Token.create({
      owner: req.user._id,
      token: tokenLicense,
      quality: 'WUBOT Plus',
      startDate: startTime,
      endDate: endTime
    })
    res.redirect('/dashboard')
  } catch (error) {
    console.log(error.message)
    return res.status(500).json({ message: 'Internal Server error' })
  }
}

exports.cancelPayment = (req, res) => {
  res.redirect('/pricing')
}

exports.customToken = async (req, res) => {
  try {
    const { discordUserId, durationToken } = req.params
    const findUser = await User.findOne({ discordId: discordUserId })
    if (!findUser) throw new Error(`Can't find a user with this id ${discordUserId}`)
    if (req.user.discordId !== '369257760593936402') throw new Error('Only available for admins')
    const durationMS = parseInt(durationToken)
    const tokenLicense = await randomstring.generate(100)
    if (durationMS === 43200000 || durationMS === 86400000 || durationMS === 604800000 || durationMS === 1296000000 || durationMS === 2592000000) {
      const newToken = await Token.create({
        owner: findUser._id,
        token: tokenLicense,
        quality: 'WUBOT Reward',
        startDate: Date.now(),
        endDate: Date.now() + durationMS
      })
    }
  } catch (err) {
    console.log(err)
  }
}
