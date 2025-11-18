# Getting Started - Economic Data Analysis Platform

## 🎉 Welcome!

Your complete economic data analysis platform is ready to go! This guide will get you up and running in minutes.

## 📋 What You Have

✅ **Full-Stack Application**
- Modern React frontend with beautiful UI
- Node.js/Express backend API
- MongoDB database
- AI-powered insights (Claude 3.5 Sonnet)
- Real-time stock data integration
- Docker deployment ready

✅ **Complete Features**
- Stock search and tracking
- Portfolio management
- Interactive charts
- AI analysis and insights
- Technical indicators
- Real-time price updates

## 🚀 Three Ways to Start

### Option 1: Use Startup Script (Easiest)

**Windows:**
```bash
start.bat
```

**Mac/Linux:**
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual Docker Command

```bash
docker-compose up --build
```

### Option 3: Without Docker (Advanced)

1. Start MongoDB locally
2. In backend folder: `npm install && npm run dev`
3. In frontend folder: `npm install && npm run dev`

## ⚡ Quick Steps

### Step 1: Prerequisites Check

- [ ] Docker Desktop installed and running
- [ ] Internet connection active
- [ ] Ports 3000, 5000, 27017 available

### Step 2: Get Alpha Vantage API Key (Optional)

1. Visit: https://www.alphavantage.co/support/#api-key
2. Enter your email (takes 30 seconds)
3. Copy your free API key
4. Open `.env` file
5. Replace `ALPHA_VANTAGE_API_KEY=demo` with your key

**Note:** You can skip this and use the demo key, but it has limited features.

### Step 3: Start the Application

Choose your preferred method above. Wait 2-3 minutes for first-time setup.

You'll see:
```
✅ MongoDB Connected
✅ Server running on port 5000
✅ Frontend ready on port 3000
```

### Step 4: Open in Browser

Navigate to: http://localhost:3000

## 🎯 What to Try First

### 1. Search for a Stock (30 seconds)
1. Click the search bar on dashboard
2. Type `AAPL` (Apple)
3. Click the result
4. View stock details, price, and charts

### 2. Add to Portfolio (1 minute)
1. On stock detail page, click "Add to Portfolio"
2. Enter quantity: `10`
3. Click "Add"
4. Go to Portfolio page to see it tracked

### 3. Generate AI Insight (2 minutes)
1. Click "AI Insights" in the menu
2. Select "Stock Analysis"
3. Enter symbol: `AAPL`
4. Click "Generate Insight"
5. Wait 5-10 seconds for Claude AI analysis

### 4. Ask AI a Question (1 minute)
1. On Insights page, scroll to "Ask AI a Question"
2. Type: "What should I know about investing in tech stocks?"
3. Click "Ask Question"
4. Get intelligent answer from AI

### 5. Explore Charts (2 minutes)
1. Go to any stock detail page
2. Try different time ranges (1D, 1W, 1M, 3M, 1Y)
3. View technical indicators below the chart
4. Check volume and price information

## 📊 Understanding the Interface

### Dashboard
- **Search Bar**: Find any stock by symbol
- **Portfolio Overview**: Your total value, profit/loss
- **Holdings**: Quick view of your stocks
- **Popular Stocks**: Quick access to major stocks

### Portfolio Page
- **Add Stock Button**: Add new holdings
- **Summary Cards**: Total value, cost, P/L, return %
- **Allocation Chart**: Visual breakdown of portfolio
- **Holdings Table**: Detailed view with edit/delete

### Stock Detail Page
- **Price Information**: Real-time quote with changes
- **Add to Portfolio**: Quick add button
- **Price Chart**: Interactive historical chart
- **Technical Indicators**: SMA, EMA, RSI, MACD, Bollinger Bands
- **Time Ranges**: Switch between different periods

### AI Insights Page
- **Generate Insight**: Get AI analysis
  - Portfolio Analysis: Overall assessment
  - Stock Analysis: Specific stock deep dive
  - Technical Analysis: Indicator interpretation
  - Market Summary: Market sentiment
- **Ask Question**: Natural language Q&A
- **Insight History**: Review past analyses

## 🔧 Keyboard Shortcuts & Tips

### Navigation
- Click logo to return to dashboard
- Use browser back button to go back
- All stock symbols are clickable

### Data Refresh
- Portfolio updates every 60 seconds
- Stock quotes refresh every minute
- Manual refresh: reload page

### Best Practices
1. Start with popular stocks (AAPL, GOOGL, TSLA)
2. Add 3-5 stocks to portfolio for good insights
3. Generate portfolio analysis after adding stocks
4. Ask specific questions to AI for better answers
5. Compare multiple time ranges for stocks

## 🔍 Sample Stocks to Try

### Tech Giants
- `AAPL` - Apple
- `MSFT` - Microsoft
- `GOOGL` - Google (Alphabet)
- `AMZN` - Amazon
- `META` - Meta (Facebook)

### Popular Stocks
- `TSLA` - Tesla
- `NVDA` - NVIDIA
- `AMD` - AMD
- `NFLX` - Netflix
- `DIS` - Disney

### ETFs (Market Indices)
- `SPY` - S&P 500
- `QQQ` - NASDAQ 100
- `DIA` - Dow Jones

## 💡 Pro Tips

### For Better Performance
1. Get your own Alpha Vantage API key (free)
2. Wait 1-2 minutes between multiple stock searches
3. Use cached data when available (faster)

### For Better AI Insights
1. Add context to questions ("What about AAPL specifically?")
2. Be specific in your queries
3. Generate portfolio analysis after adding stocks
4. Try different insight types for same stock

### For Portfolio Management
1. Track your actual investments for real insights
2. Update quantities if you buy/sell
3. Check "Portfolio Analysis" regularly
4. Use allocation chart to maintain diversity

## 🐛 Troubleshooting

### Application won't start
```bash
# Check Docker is running
docker info

# Restart Docker Desktop

# Try again
docker-compose up --build
```

### "Port already in use"
- Close applications using ports 3000, 5000, or 27017
- Or change ports in `docker-compose.yml`

### "API rate limit reached"
- Alpha Vantage free tier: 5 calls/minute
- Wait 1 minute and try again
- Get your own API key for better limits

### Stock data not loading
- Check internet connection
- Verify stock symbol is correct
- Try a different stock (some may not be available)
- Check console for errors (F12 in browser)

### AI insights not generating
- Verify OpenRouter API key in `.env`
- Check internet connection
- Try again (might be temporary issue)
- Check browser console for errors

### Charts not displaying
- Ensure stock data loaded successfully
- Try different time range
- Refresh the page
- Check browser console

## 🛑 Stopping the Application

### If using startup script
- Press `Ctrl+C`
- Wait for cleanup

### If using docker-compose directly
```bash
# Press Ctrl+C, then run:
docker-compose down
```

## 🔄 Restarting

### Quick restart
```bash
docker-compose restart
```

### Full restart with rebuild
```bash
docker-compose down
docker-compose up --build
```

## 📚 More Information

- **Complete Documentation**: See `README.md`
- **Architecture Details**: See `ARCHITECTURE.md`
- **Quick Reference**: See `QUICKSTART.md`
- **Project Overview**: See `PROJECT_SUMMARY.md`

## 🆘 Need Help?

1. Check the troubleshooting section above
2. Review the error message in terminal
3. Check browser console (F12 → Console tab)
4. Verify all services are running: `docker-compose ps`
5. Check logs: `docker-compose logs`

## 🎓 Learning Path

### Beginner
1. Search and view stocks
2. Add to portfolio
3. Generate stock insights
4. Explore charts

### Intermediate
1. Build complete portfolio
2. Track profit/loss
3. Ask AI questions
4. Compare stocks

### Advanced
1. Analyze technical indicators
2. Use AI for portfolio recommendations
3. Track multiple portfolios
4. Export data (add feature)

## 🌟 What's Next?

After getting comfortable:
1. Customize for your needs
2. Add more features
3. Integrate additional data sources
4. Share with friends
5. Deploy to production

## ✅ Success Checklist

- [ ] Application started successfully
- [ ] Can access http://localhost:3000
- [ ] Searched for a stock
- [ ] Viewed stock details
- [ ] Added stock to portfolio
- [ ] Generated AI insight
- [ ] Asked AI a question
- [ ] Explored different time ranges

**Once all checked, you're ready to go! 🎉**

## 🚀 Ready to Begin!

You're all set! Start exploring the platform and make smarter investment decisions with AI-powered insights.

**Happy Trading! 📈💰**

---

*Built with React, Node.js, MongoDB, and OpenRouter AI*

