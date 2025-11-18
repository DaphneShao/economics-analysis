const axios = require('axios');
const StockCache = require('../models/StockCache');

class StockService {
  constructor() {
    this.apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    this.baseURL = 'https://www.alphavantage.co/query';
    this.cacheMinutes = 15; // Cache real-time data for 15 minutes
    
    if (!this.apiKey) {
      console.warn('ALPHA_VANTAGE_API_KEY not set. Stock data fetching will not work.');
    }
  }

  async fetchFromAPI(params) {
    if (!this.apiKey) {
      throw new Error('Alpha Vantage API key not configured');
    }

    try {
      const response = await axios.get(this.baseURL, {
        params: {
          ...params,
          apikey: this.apiKey
        }
      });

      if (response.data['Error Message']) {
        throw new Error('Invalid stock symbol or API error');
      }

      if (response.data['Note']) {
        throw new Error('API rate limit reached. Please try again later.');
      }

      return response.data;
    } catch (error) {
      console.error('Alpha Vantage API error:', error.message);
      throw error;
    }
  }

  async getQuote(symbol) {
    // Check cache first
    const cached = await StockCache.findOne({
      symbol: symbol.toUpperCase(),
      expiresAt: { $gt: new Date() }
    });

    if (cached) {
      console.log(`Using cached data for ${symbol}`);
      return cached.data;
    }

    // Fetch from API
    const data = await this.fetchFromAPI({
      function: 'GLOBAL_QUOTE',
      symbol: symbol
    });

    const quote = data['Global Quote'];
    if (!quote || Object.keys(quote).length === 0) {
      throw new Error(`No data found for symbol ${symbol}`);
    }

    const formattedData = {
      symbol: quote['01. symbol'],
      price: parseFloat(quote['05. price']),
      change: parseFloat(quote['09. change']),
      changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
      volume: parseInt(quote['06. volume']),
      latestTradingDay: quote['07. latest trading day'],
      open: parseFloat(quote['02. open']),
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low']),
      previousClose: parseFloat(quote['08. previous close'])
    };

    // Cache the data
    const expiresAt = new Date(Date.now() + this.cacheMinutes * 60 * 1000);
    await StockCache.findOneAndUpdate(
      { symbol: symbol.toUpperCase() },
      {
        symbol: symbol.toUpperCase(),
        data: formattedData,
        lastFetched: new Date(),
        expiresAt: expiresAt
      },
      { upsert: true, new: true }
    );

    return formattedData;
  }

  async getHistoricalData(symbol, range = '1M') {
    const functionMap = {
      '1D': 'TIME_SERIES_INTRADAY',
      '1W': 'TIME_SERIES_DAILY',
      '1M': 'TIME_SERIES_DAILY',
      '3M': 'TIME_SERIES_DAILY',
      '1Y': 'TIME_SERIES_DAILY',
      'ALL': 'TIME_SERIES_DAILY'
    };

    const params = {
      function: functionMap[range] || 'TIME_SERIES_DAILY',
      symbol: symbol,
      outputsize: range === '1Y' || range === 'ALL' ? 'full' : 'compact'
    };

    if (range === '1D') {
      params.interval = '5min';
    }

    const data = await this.fetchFromAPI(params);

    let timeSeriesKey = Object.keys(data).find(key => key.includes('Time Series'));
    if (!timeSeriesKey) {
      throw new Error('No time series data found');
    }

    const timeSeries = data[timeSeriesKey];
    const formatted = Object.entries(timeSeries).map(([date, values]) => ({
      date,
      open: parseFloat(values['1. open']),
      high: parseFloat(values['2. high']),
      low: parseFloat(values['3. low']),
      close: parseFloat(values['4. close']),
      volume: parseInt(values['5. volume'])
    }));

    // Limit data points based on range
    const limits = {
      '1D': 78,    // 6.5 hours of trading in 5-min intervals
      '1W': 5,
      '1M': 30,
      '3M': 90,
      '1Y': 252,   // Trading days in a year
      'ALL': 1000
    };

    return formatted.slice(0, limits[range] || 100).reverse();
  }

  async getIndicators(symbol, historicalData = null) {
    // If historical data not provided, fetch it
    if (!historicalData) {
      historicalData = await this.getHistoricalData(symbol, '3M');
    }

    const closes = historicalData.map(d => d.close);
    const highs = historicalData.map(d => d.high);
    const lows = historicalData.map(d => d.low);

    // Calculate technical indicators
    const indicators = {
      sma20: this.calculateSMA(closes, 20),
      sma50: this.calculateSMA(closes, 50),
      ema12: this.calculateEMA(closes, 12),
      ema26: this.calculateEMA(closes, 26),
      rsi: this.calculateRSI(closes, 14),
      macd: this.calculateMACD(closes),
      bollingerBands: this.calculateBollingerBands(closes, 20, 2)
    };

    return indicators;
  }

  calculateSMA(data, period) {
    if (data.length < period) return null;
    const sum = data.slice(0, period).reduce((a, b) => a + b, 0);
    return (sum / period).toFixed(2);
  }

  calculateEMA(data, period) {
    if (data.length < period) return null;
    const multiplier = 2 / (period + 1);
    let ema = data.slice(0, period).reduce((a, b) => a + b, 0) / period;
    
    for (let i = period; i < Math.min(data.length, period + 10); i++) {
      ema = (data[i] - ema) * multiplier + ema;
    }
    
    return ema.toFixed(2);
  }

  calculateRSI(data, period = 14) {
    if (data.length < period + 1) return null;

    let gains = 0;
    let losses = 0;

    for (let i = 1; i <= period; i++) {
      const change = data[i] - data[i - 1];
      if (change > 0) gains += change;
      else losses -= change;
    }

    const avgGain = gains / period;
    const avgLoss = losses / period;

    if (avgLoss === 0) return 100;

    const rs = avgGain / avgLoss;
    const rsi = 100 - (100 / (1 + rs));

    return rsi.toFixed(2);
  }

  calculateMACD(data) {
    const ema12 = parseFloat(this.calculateEMA(data, 12));
    const ema26 = parseFloat(this.calculateEMA(data, 26));
    
    if (!ema12 || !ema26) return null;

    const macd = ema12 - ema26;
    
    return {
      macd: macd.toFixed(2),
      signal: (macd * 0.9).toFixed(2), // Simplified signal line
      histogram: (macd * 0.1).toFixed(2)
    };
  }

  calculateBollingerBands(data, period = 20, stdDev = 2) {
    const sma = parseFloat(this.calculateSMA(data, period));
    if (!sma) return null;

    const slice = data.slice(0, period);
    const variance = slice.reduce((sum, val) => sum + Math.pow(val - sma, 2), 0) / period;
    const std = Math.sqrt(variance);

    return {
      upper: (sma + stdDev * std).toFixed(2),
      middle: sma.toFixed(2),
      lower: (sma - stdDev * std).toFixed(2)
    };
  }

  async searchSymbol(query) {
    const data = await this.fetchFromAPI({
      function: 'SYMBOL_SEARCH',
      keywords: query
    });

    const matches = data.bestMatches || [];
    return matches.slice(0, 10).map(match => ({
      symbol: match['1. symbol'],
      name: match['2. name'],
      type: match['3. type'],
      region: match['4. region'],
      currency: match['8. currency']
    }));
  }
}

module.exports = new StockService();

