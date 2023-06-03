const express = require('express');
const router = express.Router();
const tokenController = require('../controllers/tokenController')

router.post('/:tokenString', tokenController.verifyToken)

module.exports = router;
