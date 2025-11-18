# System Architecture

## Overview

The Economic Data Analysis Platform is a full-stack application with three main components:

1. **Frontend** (React SPA)
2. **Backend** (Node.js/Express API)
3. **Database** (MongoDB)

Plus two external services:
- **OpenRouter AI** (for insights)
- **Alpha Vantage** (for stock data)

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         User Browser                         │
│                     http://localhost:3000                    │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ HTTP Requests
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Frontend Container                        │
│                   React 18 + Vite + TailwindCSS              │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐   │
│  │Dashboard │  │Portfolio │  │  Stock   │  │Insights │   │
│  │   Page   │  │   Page   │  │  Detail  │  │  Page   │   │
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘   │
│                                                              │
│  ┌────────────────────────────────────────────────────┐   │
│  │         React Query (State Management)             │   │
│  └────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌────────────────────────────────────────────────────┐   │
│  │            Axios (HTTP Client)                      │   │
│  └────────────────────────────────────────────────────┘   │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ API Calls
                            │ http://localhost:5000/api
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend Container                         │
│                   Node.js + Express                          │
│                                                              │
│  ┌────────────────────────────────────────────────────┐   │
│  │                  Routes Layer                       │   │
│  │  /api/stocks  /api/portfolio  /api/insights       │   │
│  └────────────────────────────────────────────────────┘   │
│                            │                                 │
│  ┌────────────────────────────────────────────────────┐   │
│  │                Controllers Layer                    │   │
│  │  Stock Controller  Portfolio Controller            │   │
│  │  Insight Controller                                 │   │
│  └────────────────────────────────────────────────────┘   │
│                            │                                 │
│  ┌────────────────────────────────────────────────────┐   │
│  │                Services Layer                       │   │
│  │                                                      │   │
│  │  ┌──────────────────┐    ┌─────────────────────┐ │   │
│  │  │  Stock Service   │    │ OpenRouter Service  │ │   │
│  │  │  - Fetch quotes  │    │ - Generate insights │ │   │
│  │  │  - Get history   │    │ - Analyze data      │ │   │
│  │  │  - Calculate     │    │ - Answer questions  │ │   │
│  │  │    indicators    │    └─────────────────────┘ │   │
│  │  └──────────────────┘                             │   │
│  └────────────────────────────────────────────────────┘   │
│                            │                                 │
│  ┌────────────────────────────────────────────────────┐   │
│  │                  Models Layer                       │   │
│  │  Portfolio  StockCache  AIInsight                  │   │
│  └────────────────────────────────────────────────────┘   │
└───────────────────────┬───────────────┬─────────────────────┘
                        │               │
         ┌──────────────┘               └────────────────┐
         │                                                │
         │ MongoDB Connection                             │ API Calls
         ▼                                                ▼
┌─────────────────────┐                    ┌───────────────────────┐
│  MongoDB Container  │                    │  External Services    │
│                     │                    │                       │
│  Collections:       │                    │  ┌─────────────────┐ │
│  - portfolios       │                    │  │ OpenRouter AI   │ │
│  - stockcaches      │                    │  │ Claude 3.5      │ │
│  - aiinsights       │                    │  └─────────────────┘ │
│                     │                    │                       │
│  Port: 27017        │                    │  ┌─────────────────┐ │
└─────────────────────┘                    │  │ Alpha Vantage   │ │
                                           │  │ Stock Data API  │ │
                                           │  └─────────────────┘ │
                                           └───────────────────────┘
```

## Data Flow Examples

### 1. Viewing a Stock

```
User → Frontend → Backend → Alpha Vantage → MongoDB (cache)
                                    ↓
                          Backend checks cache first
                                    ↓
                          Returns data to Frontend
                                    ↓
                          Frontend displays charts
```

### 2. Generating AI Insight

```
User → Frontend → Backend → Fetches stock data
                     ↓
              Formats prompt with data
                     ↓
              Calls OpenRouter AI
                     ↓
              Receives AI response
                     ↓
              Saves to MongoDB
                     ↓
              Returns to Frontend
                     ↓
              Displays insight
```

### 3. Managing Portfolio

```
User adds stock → Frontend → Backend → MongoDB (save)
                                         ↓
User views portfolio → Frontend → Backend → MongoDB (read)
                                         ↓
                     Backend fetches current prices
                                         ↓
                     Calculates P/L and metrics
                                         ↓
                     Returns to Frontend
                                         ↓
                     Display with charts
```

## Technology Choices

### Frontend: React + Vite

**Why?**
- Fast development with HMR
- Modern tooling
- Great ecosystem
- Component reusability

**Key Libraries:**
- `react-query`: Server state management and caching
- `recharts`: Financial charts and visualizations
- `tailwindcss`: Rapid UI development
- `axios`: HTTP client with interceptors

### Backend: Node.js + Express

**Why?**
- JavaScript full-stack consistency
- Large ecosystem (npm)
- Non-blocking I/O for API calls
- Easy integration with MongoDB

**Key Libraries:**
- `mongoose`: MongoDB ODM
- `axios`: External API calls
- `express-validator`: Input validation
- `morgan`: Request logging

### Database: MongoDB

**Why?**
- Flexible schema for varied stock data
- Easy to scale
- Native JSON support
- Good performance for read-heavy workloads

**Collections:**
- `portfolios`: User's stock holdings
- `stockcaches`: Cached API responses
- `aiinsights`: Generated AI analyses

### External APIs

**OpenRouter AI (Claude 3.5 Sonnet)**
- High-quality financial analysis
- Natural language understanding
- Consistent API
- Cost-effective

**Alpha Vantage**
- Free tier available
- Comprehensive stock data
- Technical indicators
- Real-time and historical data

## Caching Strategy

### Stock Data Caching
- Real-time quotes: 15-minute cache
- Historical data: 1-day cache
- Reduces API calls
- Improves performance
- Stored in MongoDB

### Frontend Caching
- React Query handles client-side cache
- 5-minute stale time
- Background refetch
- Optimistic updates for mutations

## Scalability Considerations

### Current Setup (Development)
- Suitable for 1-100 users
- Single instance of each service
- Local development

### Production Improvements
1. **Load Balancing**: Multiple backend instances
2. **Database**: MongoDB replica set or Atlas
3. **Caching**: Redis for faster cache access
4. **CDN**: Serve frontend assets
5. **Rate Limiting**: Protect APIs
6. **Authentication**: User accounts and auth
7. **Monitoring**: Logging and metrics
8. **CI/CD**: Automated deployments

## Security Considerations

### Current Implementation
- CORS protection
- Input validation
- Environment variables for secrets
- MongoDB connection security

### Production Requirements
- HTTPS/TLS encryption
- API rate limiting
- User authentication (JWT)
- Input sanitization
- SQL injection prevention (using Mongoose)
- XSS protection
- CSRF tokens
- Security headers (helmet.js)

## Performance Optimizations

1. **Caching**: Reduce external API calls
2. **Lazy Loading**: Frontend route-based code splitting
3. **Pagination**: Limit data returned
4. **Indexes**: MongoDB indexes on symbol and date fields
5. **Compression**: Gzip responses
6. **Bundling**: Vite optimizes frontend bundle

## Monitoring Points

### Health Checks
- `/health` endpoint for backend
- MongoDB connection status
- External API availability

### Metrics to Track
- API response times
- Cache hit rates
- Error rates
- OpenRouter API costs
- Alpha Vantage API usage

## Development Workflow

1. **Local Development**: Use `docker-compose up`
2. **Hot Reload**: Frontend (Vite) and Backend (nodemon)
3. **Testing**: Add tests with Jest (backend) and Vitest (frontend)
4. **Linting**: ESLint for code quality
5. **Version Control**: Git with feature branches

## Deployment Options

### Option 1: Docker Compose (Simple)
- Deploy to VM with Docker
- Single docker-compose.yml
- Use nginx as reverse proxy

### Option 2: Kubernetes (Advanced)
- Separate deployments for each service
- Auto-scaling
- Health checks and restarts
- Service mesh (optional)

### Option 3: Cloud PaaS
- Frontend: Vercel/Netlify
- Backend: Heroku/Render/Railway
- Database: MongoDB Atlas
- Easiest for beginners

## Future Enhancements

1. **Real-time Updates**: WebSocket for live prices
2. **More Indicators**: Additional technical analysis
3. **Alerts**: Price alerts and notifications
4. **Export**: PDF reports
5. **Social**: Share insights
6. **Mobile App**: React Native version
7. **Advanced Charts**: Candlestick, volume overlays
8. **News Integration**: Stock news feeds
9. **Backtesting**: Historical portfolio simulation
10. **Multi-user**: User accounts and permissions

---

This architecture is designed to be simple yet scalable, following best practices while remaining easy to understand and extend.

