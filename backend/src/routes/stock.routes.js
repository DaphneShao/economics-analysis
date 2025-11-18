const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stock.controller');

// Search for stocks
router.get('/search', stockController.searchStock);

// Get stock quote
router.get('/:symbol', stockController.getStockQuote);

// Get stock details (quote + indicators + recent history)
router.get('/:symbol/details', stockController.getStockDetails);

// Get historical data
router.get('/:symbol/history', stockController.getStockHistory);

// Get technical indicators
router.get('/:symbol/indicators', stockController.getStockIndicators);

module.exports = router;

