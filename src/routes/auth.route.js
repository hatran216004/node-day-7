const express = require('express');
const { authController } = require('@/controllers');
const authRequired = require('@/middlewares/authRequired');

const router = express.Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/refresh-token', authController.refreshToken);
router.post('/logout', authRequired, authController.logout);

router.post('/verify-email', authController.verifyEmail);
router.put('/change-password', authRequired, authController.changePassword);

module.exports = router;
