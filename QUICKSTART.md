# Quick Start Guide

Get the Economic Data Analysis Platform running in 3 simple steps!

## Prerequisites

- Docker Desktop installed and running
- Internet connection

## Step 1: Get Alpha Vantage API Key (Optional but Recommended)

1. Visit https://www.alphavantage.co/support/#api-key
2. Fill in your details (takes 30 seconds)
3. Copy your free API key
4. Open `.env` file and replace `demo` with your key:
   ```
   ALPHA_VANTAGE_API_KEY=your_key_here
   ```

**Note**: You can skip this step and use the `demo` key, but it has limited functionality.

## Step 2: Start the Application

Open terminal in the project directory and run:

```bash
docker-compose up --build
```

Wait for all services to start (takes 2-3 minutes first time). You'll see:
- ✅ MongoDB Connected
- ✅ Server running on port 5000
- ✅ Frontend ready on port 3000

## Step 3: Open the Application

Open your browser and go to:
```
http://localhost:3000
```

## What to Try First

### 1. Search for a Stock
- Click the search bar on the dashboard
- Type `AAPL` (Apple) or `TSLA` (Tesla)
- Click on the result to see details

### 2. Add to Portfolio
- On the stock detail page, click "Add to Portfolio"
- Enter quantity (e.g., 10 shares)
- Submit to track it

### 3. Generate AI Insights
- Go to "AI Insights" from the top menu
- Select "Stock Analysis"
- Enter a symbol like `AAPL`
- Click "Generate Insight"
- Wait 5-10 seconds for AI analysis

### 4. Ask AI Questions
- On the Insights page, scroll to "Ask AI a Question"
- Try: "What factors should I consider when investing in tech stocks?"
- Click "Ask Question"

## Stopping the Application

Press `Ctrl+C` in the terminal, then:

```bash
docker-compose down
```

## Restarting

Next time, just run:

```bash
docker-compose up
```

(No need for `--build` unless you changed code)

## Troubleshooting

### "API rate limit reached"
- Alpha Vantage free tier limits to 5 calls/minute
- Wait 1 minute and try again
- Get your own free API key for better limits

### "Port already in use"
- Another application is using ports 3000, 5000, or 27017
- Stop that application or change ports in `docker-compose.yml`

### "Cannot connect to Docker"
- Make sure Docker Desktop is running
- Restart Docker Desktop

### Charts not showing
- Make sure stock data loaded successfully
- Try a different time range (1W, 1M, 3M)
- Some stocks may have limited historical data with demo key

## Need Help?

Check `README.md` for detailed documentation and troubleshooting.

---

**Enjoy analyzing the markets with AI! 📈🤖**

