# Economic Data Analysis Platform

A full-stack web application for stock market analysis with AI-powered insights using React, Node.js/Express, MongoDB, and OpenRouter AI API.

## Features

- 📈 **Real-time Stock Data**: Track stock prices, volumes, and market movements
- 💼 **Portfolio Management**: Add, edit, and track your investment portfolio
- 📊 **Interactive Charts**: Visualize stock performance with Recharts
- 🤖 **AI-Powered Insights**: Get automated analysis and recommendations using OpenRouter AI (Claude 3.5 Sonnet)
- 📉 **Technical Indicators**: SMA, EMA, RSI, MACD, Bollinger Bands
- 🔍 **Stock Search**: Find and explore stocks easily
- 📱 **Responsive Design**: Modern UI with TailwindCSS

## Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- React Query
- Recharts
- React Router
- Axios

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- OpenRouter AI API
- Alpha Vantage API

### DevOps
- Docker & Docker Compose
- Multi-container setup

## Prerequisites

- Docker and Docker Compose installed
- OpenRouter API key (provided)
- Alpha Vantage API key (free tier available)

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd economics
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
# OpenRouter API Key (already provided)
OPENROUTER_API_KEY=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

# Get a free Alpha Vantage key at: https://www.alphavantage.co/support/#api-key
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key_here
```

**Note**: You can use `demo` as the Alpha Vantage API key for testing, but it has limited functionality. Get a free key for full features.

### 3. Start the Application

```bash
docker-compose up --build
```

This will start all services:
- MongoDB on `mongodb://localhost:27017`
- Backend API on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

### Stock Endpoints
- `GET /api/stocks/search?query=AAPL` - Search for stocks
- `GET /api/stocks/:symbol` - Get stock quote
- `GET /api/stocks/:symbol/details` - Get detailed stock info
- `GET /api/stocks/:symbol/history?range=1M` - Get historical data
- `GET /api/stocks/:symbol/indicators` - Get technical indicators

### Portfolio Endpoints
- `GET /api/portfolio` - Get all portfolio items
- `GET /api/portfolio/analysis` - Get portfolio analytics
- `POST /api/portfolio` - Add stock to portfolio
- `PUT /api/portfolio/:id` - Update portfolio item
- `DELETE /api/portfolio/:id` - Remove from portfolio

### AI Insights Endpoints
- `POST /api/insights/generate` - Generate AI insights
  ```json
  { "type": "stock|portfolio|technical|market", "symbols": ["AAPL"] }
  ```
- `GET /api/insights/history` - Get insight history
- `POST /api/insights/ask` - Ask AI a question
  ```json
  { "question": "What are the best sectors?", "symbols": ["AAPL"] }
  ```

## Usage Guide

### 1. Search for Stocks
- Use the search bar on the dashboard
- Enter stock symbols (e.g., AAPL, GOOGL, TSLA)
- Click on results to view details

### 2. Add to Portfolio
- Search for a stock or go to stock detail page
- Click "Add to Portfolio"
- Enter quantity and purchase details
- Submit to add to your portfolio

### 3. View Portfolio
- Navigate to Portfolio page
- See all your holdings with real-time prices
- View profit/loss for each position
- Edit or delete holdings as needed

### 4. Generate AI Insights
- Go to AI Insights page
- Choose insight type:
  - **Portfolio Analysis**: Overall portfolio assessment
  - **Stock Analysis**: Deep dive into specific stock
  - **Technical Analysis**: Technical indicators breakdown
  - **Market Summary**: Market sentiment overview
- Click "Generate Insight" to get AI-powered analysis

### 5. Ask AI Questions
- Go to AI Insights page
- Type your question in the "Ask AI" section
- Optionally specify a stock symbol for context
- Get instant answers from Claude AI

## Development

### Running Without Docker

#### Backend
```bash
cd backend
npm install
# Create .env file with environment variables
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### MongoDB
Make sure MongoDB is running locally on port 27017.

### Project Structure

```
economics/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic services
│   │   └── server.js        # Express server
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env.example
└── README.md
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://mongodb:27017/economic-data |
| `OPENROUTER_API_KEY` | OpenRouter API key | (required) |
| `ALPHA_VANTAGE_API_KEY` | Alpha Vantage API key | demo |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |
| `VITE_API_URL` | Backend API URL | http://localhost:5000/api |

## API Rate Limits

- **Alpha Vantage Free Tier**: 5 API calls per minute, 500 per day
- **OpenRouter**: Depends on your plan

Consider implementing additional caching or upgrading to paid plans for production use.

## Troubleshooting

### Docker Issues

**Problem**: Containers not starting
```bash
# Check logs
docker-compose logs

# Restart services
docker-compose down
docker-compose up --build
```

**Problem**: Port already in use
```bash
# Change ports in docker-compose.yml or stop conflicting services
```

### API Issues

**Problem**: "API rate limit reached"
- Wait a few minutes (Alpha Vantage has rate limits)
- Consider getting a premium API key
- Check cached data in MongoDB

**Problem**: "Stock not found"
- Verify the stock symbol is correct
- Some stocks may not be available in Alpha Vantage

### Frontend Issues

**Problem**: API calls failing
- Check that backend is running
- Verify `VITE_API_URL` in environment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues and questions:
- Check the Troubleshooting section
- Review API documentation
- Create an issue in the repository

## Acknowledgments

- OpenRouter AI for providing AI capabilities
- Alpha Vantage for stock market data
- All open-source libraries used in this project

---

**Built with ❤️ using React, Node.js, MongoDB, and OpenRouter AI**

