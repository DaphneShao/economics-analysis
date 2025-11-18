const Portfolio = require('../models/Portfolio');
const stockService = require('../services/stock.service');
const asyncHandler = require('../middleware/asyncHandler');

exports.getAllPortfolio = asyncHandler(async (req, res) => {
  const portfolio = await Portfolio.find().sort({ createdAt: -1 });

  // Update current prices for all holdings
  const updatedPortfolio = await Promise.all(
    portfolio.map(async (holding) => {
      try {
        const quote = await stockService.getQuote(holding.symbol);
        holding.currentPrice = quote.price;
        holding.lastUpdated = new Date();
        await holding.save();
        return holding;
      } catch (error) {
        console.error(`Error updating ${holding.symbol}:`, error.message);
        return holding;
      }
    })
  );

  res.json({
    success: true,
    data: updatedPortfolio
  });
});

exports.addToPortfolio = asyncHandler(async (req, res) => {
  const { symbol, name, quantity, purchasePrice, purchaseDate } = req.body;

  // Validate required fields
  if (!symbol || !name || !quantity || !purchasePrice) {
    return res.status(400).json({
      success: false,
      error: 'Symbol, name, quantity, and purchase price are required'
    });
  }

  // Get current price
  let currentPrice = purchasePrice;
  try {
    const quote = await stockService.getQuote(symbol);
    currentPrice = quote.price;
  } catch (error) {
    console.warn(`Could not fetch current price for ${symbol}, using purchase price`);
  }

  const portfolioItem = await Portfolio.create({
    symbol: symbol.toUpperCase(),
    name,
    quantity,
    purchasePrice,
    purchaseDate: purchaseDate || new Date(),
    currentPrice
  });

  res.status(201).json({
    success: true,
    data: portfolioItem
  });
});

exports.updatePortfolio = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  const portfolioItem = await Portfolio.findById(id);

  if (!portfolioItem) {
    return res.status(404).json({
      success: false,
      error: 'Portfolio item not found'
    });
  }

  // Update allowed fields
  const allowedUpdates = ['quantity', 'purchasePrice', 'purchaseDate'];
  allowedUpdates.forEach(field => {
    if (updates[field] !== undefined) {
      portfolioItem[field] = updates[field];
    }
  });

  // Update current price
  try {
    const quote = await stockService.getQuote(portfolioItem.symbol);
    portfolioItem.currentPrice = quote.price;
    portfolioItem.lastUpdated = new Date();
  } catch (error) {
    console.warn(`Could not update price for ${portfolioItem.symbol}`);
  }

  await portfolioItem.save();

  res.json({
    success: true,
    data: portfolioItem
  });
});

exports.deleteFromPortfolio = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const portfolioItem = await Portfolio.findById(id);

  if (!portfolioItem) {
    return res.status(404).json({
      success: false,
      error: 'Portfolio item not found'
    });
  }

  await portfolioItem.deleteOne();

  res.json({
    success: true,
    message: 'Portfolio item deleted successfully'
  });
});

exports.getPortfolioAnalysis = asyncHandler(async (req, res) => {
  const portfolio = await Portfolio.find();

  if (portfolio.length === 0) {
    return res.json({
      success: true,
      data: {
        totalValue: 0,
        totalCost: 0,
        totalProfitLoss: 0,
        profitLossPercentage: 0,
        holdings: []
      }
    });
  }

  // Update all current prices
  await Promise.all(
    portfolio.map(async (holding) => {
      try {
        const quote = await stockService.getQuote(holding.symbol);
        holding.currentPrice = quote.price;
        holding.lastUpdated = new Date();
        await holding.save();
      } catch (error) {
        console.error(`Error updating ${holding.symbol}:`, error.message);
      }
    })
  );

  // Calculate totals
  const totalValue = portfolio.reduce((sum, item) => 
    sum + (item.quantity * item.currentPrice), 0
  );
  
  const totalCost = portfolio.reduce((sum, item) => 
    sum + (item.quantity * item.purchasePrice), 0
  );
  
  const totalProfitLoss = totalValue - totalCost;
  const profitLossPercentage = totalCost > 0 ? (totalProfitLoss / totalCost) * 100 : 0;

  // Calculate allocation percentages
  const holdings = portfolio.map(item => {
    const value = item.quantity * item.currentPrice;
    const allocation = totalValue > 0 ? (value / totalValue) * 100 : 0;
    
    return {
      id: item._id,
      symbol: item.symbol,
      name: item.name,
      quantity: item.quantity,
      purchasePrice: item.purchasePrice,
      currentPrice: item.currentPrice,
      value: value,
      allocation: allocation.toFixed(2),
      profitLoss: (item.currentPrice - item.purchasePrice) * item.quantity,
      profitLossPercentage: item.purchasePrice > 0 
        ? ((item.currentPrice - item.purchasePrice) / item.purchasePrice * 100).toFixed(2)
        : 0
    };
  });

  res.json({
    success: true,
    data: {
      totalValue: totalValue.toFixed(2),
      totalCost: totalCost.toFixed(2),
      totalProfitLoss: totalProfitLoss.toFixed(2),
      profitLossPercentage: profitLossPercentage.toFixed(2),
      holdings: holdings.sort((a, b) => b.allocation - a.allocation),
      lastUpdated: new Date()
    }
  });
});

