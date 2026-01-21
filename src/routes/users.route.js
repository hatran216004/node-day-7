const express = require('express');
const { userController } = require('@/controllers');
const authRequired = require('@/middlewares/authRequired');

const router = express.Router();

router.get('/search', authRequired, userController.search);
router.get('/me', authRequired, userController.getCurrentUser);

module.exports = router;
