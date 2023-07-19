const express = require('express')
const router = express.Router()
const { isAuthorized, isNotAuthorized } = require('../utils/auth')
const userController = require('../controllers/userController')

router.get('/', userController.home)
router.get('/logout', userController.logout)
router.get('/dashboard', isAuthorized, userController.dashboard)
router.post('/dashboard/tokens', userController.tokenList)
router.get('/pricing', userController.pricing)
router.get('/version', userController.version)
router.get('/privacy-policy', userController.privacyPolicy)
router.get('/tos', userController.tos)
router.get('/faq', userController.faq)
router.post('/dashboard/refresh/:tokenString', userController.refreshToken)

module.exports = router
