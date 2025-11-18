const express = require('express');
const router = express.Router();
const portfolioController = require('../controllers/portfolio.controller');

// Get all portfolio items
router.get('/', portfolioController.getAllPortfolio);

// Get portfolio analysis
router.get('/analysis', portfolioController.getPortfolioAnalysis);

// Add to portfolio
router.post('/', portfolioController.addToPortfolio);

// Update portfolio item
router.put('/:id', portfolioController.updatePortfolio);

// Delete from portfolio
router.delete('/:id', portfolioController.deleteFromPortfolio);

module.exports = router;

