const express = require('express');
const router = express.Router();
const insightController = require('../controllers/insight.controller');

// Generate AI insight
router.post('/generate', insightController.generateInsight);

// Get insight history
router.get('/history', insightController.getInsightHistory);

// Ask a question
router.post('/ask', insightController.askQuestion);

module.exports = router;

