import { useState } from 'react'
import StockSearch from '../components/StockSearch'
import PortfolioSummary from '../components/PortfolioSummary'
import { usePortfolio } from '../hooks/usePortfolio'
import { TrendingUp, TrendingDown, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const { data: portfolioData, isLoading } = usePortfolio()

  const watchlist = ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Track your portfolio and explore market data</p>
      </div>

      {/* Stock Search */}
      <div className="max-w-2xl">
        <StockSearch />
      </div>

      {/* Portfolio Summary */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Portfolio Overview</h2>
          <button
            onClick={() => navigate('/portfolio')}
            className="btn-primary text-sm"
          >
            View Full Portfolio
          </button>
        </div>
        <PortfolioSummary />
      </div>

      {/* Holdings */}
      {!isLoading && portfolioData?.data?.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Holdings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolioData.data.map((holding) => {
              const isProfit = holding.currentPrice >= holding.purchasePrice
              return (
                <div
                  key={holding._id}
                  onClick={() => navigate(`/stock/${holding.symbol}`)}
                  className="card cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{holding.symbol}</h3>
                      <p className="text-sm text-gray-500">{holding.name}</p>
                    </div>
                    {isProfit ? (
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-red-600" />
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Quantity</span>
                      <span className="font-medium">{holding.quantity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Current Price</span>
                      <span className="font-medium">${holding.currentPrice?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gray-200">
                      <span className="text-sm text-gray-500">P/L</span>
                      <span className={`font-semibold ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                        {isProfit ? '+' : ''}
                        {((holding.currentPrice - holding.purchasePrice) / holding.purchasePrice * 100).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/insights')}
          className="card hover:shadow-lg transition-shadow cursor-pointer text-left"
        >
          <div className="flex items-center">
            <Sparkles className="h-8 w-8 text-primary-600 mr-4" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
              <p className="text-sm text-gray-500">Get AI-powered analysis and recommendations</p>
            </div>
          </div>
        </button>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Popular Stocks</h3>
          <div className="space-y-2">
            {watchlist.map((symbol) => (
              <button
                key={symbol}
                onClick={() => navigate(`/stock/${symbol}`)}
                className="w-full text-left px-3 py-2 rounded hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-primary-600">{symbol}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

