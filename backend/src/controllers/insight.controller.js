const AIInsight = require('../models/AIInsight');
const Portfolio = require('../models/Portfolio');
const openRouterService = require('../services/openrouter.service');
const stockService = require('../services/stock.service');
const asyncHandler = require('../middleware/asyncHandler');

exports.generateInsight = asyncHandler(async (req, res) => {
  const { type, symbols } = req.body;

  if (!type) {
    return res.status(400).json({
      success: false,
      error: 'Type is required (stock, portfolio, market, technical)'
    });
  }

  let insight;
  let insightSymbols = [];

  switch (type) {
    case 'stock':
      if (!symbols || symbols.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'At least one symbol is required for stock analysis'
        });
      }

      const symbol = symbols[0];
      insightSymbols = [symbol];
      
      // Get stock data
      const [quote, history] = await Promise.all([
        stockService.getQuote(symbol),
        stockService.getHistoricalData(symbol, '1M')
      ]);
      const indicators = await stockService.getIndicators(symbol, history);

      // Get company info (using quote data)
      const stockData = {
        symbol: quote.symbol,
        name: symbol, // In production, you'd fetch the company name
        price: quote.price,
        change: quote.change,
        changePercent: quote.changePercent,
        volume: quote.volume,
        indicators
      };

      insight = await openRouterService.analyzeStock(stockData);
      break;

    case 'portfolio':
      const portfolio = await Portfolio.find();
      
      if (portfolio.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Portfolio is empty. Add stocks to generate insights.'
        });
      }

      // Update current prices
      const updatedPortfolio = await Promise.all(
        portfolio.map(async (holding) => {
          try {
            const quote = await stockService.getQuote(holding.symbol);
            holding.currentPrice = quote.price;
            return {
              symbol: holding.symbol,
              quantity: holding.quantity,
              currentPrice: holding.currentPrice,
              totalValue: holding.quantity * holding.currentPrice,
              totalCost: holding.quantity * holding.purchasePrice,
              profitLossPercentage: ((holding.currentPrice - holding.purchasePrice) / holding.purchasePrice * 100)
            };
          } catch (error) {
            return {
              symbol: holding.symbol,
              quantity: holding.quantity,
              currentPrice: holding.currentPrice,
              totalValue: holding.quantity * holding.currentPrice,
              totalCost: holding.quantity * holding.purchasePrice,
              profitLossPercentage: 0
            };
          }
        })
      );

      insightSymbols = portfolio.map(h => h.symbol);
      insight = await openRouterService.analyzePortfolio(updatedPortfolio);
      break;

    case 'technical':
      if (!symbols || symbols.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Symbol is required for technical analysis'
        });
      }

      const techSymbol = symbols[0];
      insightSymbols = [techSymbol];
      
      const techHistory = await stockService.getHistoricalData(techSymbol, '3M');
      const techIndicators = await stockService.getIndicators(techSymbol, techHistory);

      insight = await openRouterService.analyzeTechnicalIndicators(techSymbol, techIndicators);
      break;

    case 'market':
      if (!symbols || symbols.length === 0) {
        // Use default major indices
        insightSymbols = ['SPY', 'QQQ', 'DIA'];
      } else {
        insightSymbols = symbols;
      }

      const stocksData = await Promise.all(
        insightSymbols.map(async (sym) => {
          try {
            return await stockService.getQuote(sym);
          } catch (error) {
            return null;
          }
        })
      );

      const validStocksData = stocksData.filter(s => s !== null);
      insight = await openRouterService.generateMarketSummary(validStocksData);
      break;

    default:
      return res.status(400).json({
        success: false,
        error: 'Invalid insight type'
      });
  }

  // Save insight to database
  const savedInsight = await AIInsight.create({
    type,
    symbols: insightSymbols,
    insight,
    metadata: {
      generatedBy: 'openrouter',
      model: 'claude-3.5-sonnet'
    }
  });

  res.json({
    success: true,
    data: savedInsight
  });
});

exports.getInsightHistory = asyncHandler(async (req, res) => {
  const { type, limit = 10 } = req.query;

  const query = type ? { type } : {};
  
  const insights = await AIInsight.find(query)
    .sort({ generatedAt: -1 })
    .limit(parseInt(limit));

  res.json({
    success: true,
    data: insights
  });
});

exports.askQuestion = asyncHandler(async (req, res) => {
  const { question, symbols } = req.body;

  if (!question) {
    return res.status(400).json({
      success: false,
      error: 'Question is required'
    });
  }

  // If symbols provided, get their data for context
  let context = '';
  if (symbols && symbols.length > 0) {
    const stocksData = await Promise.all(
      symbols.map(async (symbol) => {
        try {
          const quote = await stockService.getQuote(symbol);
          return `${symbol}: $${quote.price} (${quote.changePercent > 0 ? '+' : ''}${quote.changePercent}%)`;
        } catch (error) {
          return null;
        }
      })
    );
    context = stocksData.filter(s => s).join(', ');
  }

  const prompt = context 
    ? `Based on the following stock data: ${context}\n\nQuestion: ${question}`
    : question;

  const answer = await openRouterService.generateInsight(prompt);

  // Save the Q&A as an insight
  const savedInsight = await AIInsight.create({
    type: 'question',
    symbols: symbols || [],
    insight: `Q: ${question}\n\nA: ${answer}`,
    metadata: {
      question,
      answer
    }
  });

  res.json({
    success: true,
    data: {
      question,
      answer,
      id: savedInsight._id
    }
  });
});

