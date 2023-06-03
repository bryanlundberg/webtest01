const express = require('express');
const router = express.Router();
const { isAuthorized, isNotAuthorized } = require('../utils/auth')
const userController = require("../controllers/userController");

router.get('/', userController.home);
router.get('/logout', userController.logout)
router.get('/dashboard', isAuthorized, userController.dashboard);
router.get('/pricing', userController.pricing);
router.get('/status', userController.status);

module.exports = router;
