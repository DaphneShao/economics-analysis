const stockService = require('../services/stock.service');
const asyncHandler = require('../middleware/asyncHandler');

exports.searchStock = asyncHandler(async (req, res) => {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({
      success: false,
      error: 'Query parameter is required'
    });
  }

  const results = await stockService.searchSymbol(query);

  res.json({
    success: true,
    data: results
  });
});

exports.getStockQuote = asyncHandler(async (req, res) => {
  const { symbol } = req.params;

  const quote = await stockService.getQuote(symbol);

  res.json({
    success: true,
    data: quote
  });
});

exports.getStockHistory = asyncHandler(async (req, res) => {
  const { symbol } = req.params;
  const { range = '1M' } = req.query;

  const history = await stockService.getHistoricalData(symbol, range);

  res.json({
    success: true,
    data: history,
    range
  });
});

exports.getStockIndicators = asyncHandler(async (req, res) => {
  const { symbol } = req.params;

  // First get historical data
  const history = await stockService.getHistoricalData(symbol, '3M');
  
  // Then calculate indicators
  const indicators = await stockService.getIndicators(symbol, history);

  res.json({
    success: true,
    data: {
      symbol,
      indicators,
      calculatedAt: new Date()
    }
  });
});

exports.getStockDetails = asyncHandler(async (req, res) => {
  const { symbol } = req.params;

  // Get quote and indicators in parallel
  const [quote, history] = await Promise.all([
    stockService.getQuote(symbol),
    stockService.getHistoricalData(symbol, '1M')
  ]);

  const indicators = await stockService.getIndicators(symbol, history);

  res.json({
    success: true,
    data: {
      quote,
      indicators,
      recentHistory: history.slice(-5) // Last 5 days
    }
  });
});

