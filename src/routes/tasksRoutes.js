const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasksController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, tasksController.createTask);
router.get('/', authMiddleware, tasksController.getTasks);
router.put('/:id', authMiddleware, tasksController.updateTask);
router.delete('/:id', authMiddleware, tasksController.deleteTask);

module.exports = router;