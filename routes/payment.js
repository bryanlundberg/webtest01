const express = require('express')
const router = express.Router()
const paymentController = require('../controllers/paymentController')

router.post('/create-order', paymentController.createOrder)
router.get('/capture-order', paymentController.captureOrder)
router.get('/cancel-payment', paymentController.cancelPayment)
router.post('/custom/:discordUserId/:durationToken', paymentController.customToken)

module.exports = router
