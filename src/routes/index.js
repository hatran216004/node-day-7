const express = require('express');

const authRoutes = require('./auth.route');
const userRoutes = require('./users.route');
const taskRoutes = require('./task.route');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/tasks', taskRoutes);

module.exports = router;
