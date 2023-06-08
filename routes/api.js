const express = require('express')
const router = express.Router()
const tokenController = require('../controllers/tokenController')

router.post('/version/:version', tokenController.verifyVersion)
router.post('/change/:tokenString', tokenController.changeTokenInUse)
router.post('/:tokenString/:hwid', tokenController.verifyToken)

module.exports = router
