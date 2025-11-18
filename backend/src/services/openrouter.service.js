const axios = require('axios');

class OpenRouterService {
  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY;
    this.baseURL = 'https://openrouter.ai/api/v1';
    this.model = 'anthropic/claude-3.5-sonnet';
    
    if (!this.apiKey) {
      console.warn('OPENROUTER_API_KEY not set. AI insights will not work.');
    }
  }

  async generateInsight(prompt, context = {}) {
    if (!this.apiKey) {
      throw new Error('OpenRouter API key not configured');
    }

    try {
      const response = await axios.post(
        `${this.baseURL}/chat/completions`,
        {
          model: this.model,
          messages: [
            {
              role: 'system',
              content: 'You are a financial analyst AI assistant specializing in stock market analysis. Provide clear, actionable insights based on the data provided. Keep responses concise and professional.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 1000
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:5000',
            'X-Title': 'Economic Data Analysis Platform'
          }
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API error:', error.response?.data || error.message);
      throw new Error(`AI service error: ${error.response?.data?.error?.message || error.message}`);
    }
  }

  async analyzeStock(stockData) {
    const { symbol, name, price, change, changePercent, volume, indicators } = stockData;
    
    const prompt = `Analyze the following stock and provide insights:

Stock: ${name} (${symbol})
Current Price: $${price}
Change: ${change > 0 ? '+' : ''}${change} (${changePercent > 0 ? '+' : ''}${changePercent}%)
Volume: ${volume}

Technical Indicators:
${indicators ? JSON.stringify(indicators, null, 2) : 'Not available'}

Please provide:
1. A brief assessment of the current price action
2. Technical indicator interpretation
3. Short-term outlook
4. Key levels to watch

Keep the analysis concise and actionable.`;

    return await this.generateInsight(prompt);
  }

  async analyzePortfolio(portfolioData) {
    const totalValue = portfolioData.reduce((sum, item) => sum + item.totalValue, 0);
    const totalCost = portfolioData.reduce((sum, item) => sum + item.totalCost, 0);
    const totalProfitLoss = totalValue - totalCost;
    const profitLossPercent = ((totalProfitLoss / totalCost) * 100).toFixed(2);

    const holdings = portfolioData.map(item => 
      `- ${item.symbol}: ${item.quantity} shares, Current: $${item.currentPrice}, P/L: ${item.profitLossPercentage.toFixed(2)}%`
    ).join('\n');

    const prompt = `Analyze the following investment portfolio:

Total Portfolio Value: $${totalValue.toFixed(2)}
Total Cost: $${totalCost.toFixed(2)}
Total Profit/Loss: $${totalProfitLoss.toFixed(2)} (${profitLossPercent}%)

Holdings:
${holdings}

Please provide:
1. Overall portfolio assessment
2. Risk analysis and diversification comments
3. Recommendations for improvement
4. Stocks that may need attention

Keep the analysis practical and actionable.`;

    return await this.generateInsight(prompt);
  }

  async analyzeTechnicalIndicators(symbol, indicators) {
    const prompt = `Analyze the technical indicators for ${symbol}:

${JSON.stringify(indicators, null, 2)}

Provide a concise technical analysis covering:
1. What these indicators are telling us
2. Buy/sell/hold signals
3. Key support and resistance levels
4. Overall technical outlook

Keep it brief and actionable.`;

    return await this.generateInsight(prompt);
  }

  async generateMarketSummary(stocksData) {
    const stocksSummary = stocksData.map(stock => 
      `${stock.symbol}: $${stock.price}, ${stock.changePercent > 0 ? '+' : ''}${stock.changePercent}%`
    ).join('\n');

    const prompt = `Provide a brief market summary based on these stocks:

${stocksSummary}

Give a concise overview of:
1. Overall market sentiment
2. Notable movers
3. Key observations
4. What to watch

Keep it brief and insightful.`;

    return await this.generateInsight(prompt);
  }
}

module.exports = new OpenRouterService();

