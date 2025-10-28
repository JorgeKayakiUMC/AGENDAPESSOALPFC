const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rota protegida para obter estatísticas
router.get('/stats', authMiddleware, dashboardController.getStats);

module.exports = router;