const express = require('express');
const { taskController } = require('@/controllers');
const authRequired = require('@/middlewares/authRequired');

const router = express.Router();

router.use(authRequired);

router.get('/', taskController.getAll);
router.get('/:id', taskController.getOne);

router.post('/', taskController.create);
router.put('/:id', taskController.update);
router.delete('/:id', taskController.deleteOne);

module.exports = router;
