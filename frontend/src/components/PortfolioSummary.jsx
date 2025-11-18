import { Briefcase, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import { usePortfolioAnalysis } from '../hooks/usePortfolio'

function PortfolioSummary() {
  const { data, isLoading } = usePortfolioAnalysis()

  if (isLoading) {
    return (
      <div className="card">
        <p className="text-gray-500">Loading portfolio...</p>
      </div>
    )
  }

  if (!data?.data) {
    return null
  }

  const analysis = data.data
  const isProfit = parseFloat(analysis.totalProfitLoss) >= 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Value</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              ${parseFloat(analysis.totalValue).toLocaleString()}
            </p>
          </div>
          <Briefcase className="h-10 w-10 text-primary-600" />
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Cost</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              ${parseFloat(analysis.totalCost).toLocaleString()}
            </p>
          </div>
          <DollarSign className="h-10 w-10 text-gray-600" />
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Profit/Loss</p>
            <p className={`text-2xl font-bold mt-1 ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
              {isProfit ? '+' : ''}${parseFloat(analysis.totalProfitLoss).toLocaleString()}
            </p>
          </div>
          {isProfit ? (
            <TrendingUp className="h-10 w-10 text-green-600" />
          ) : (
            <TrendingDown className="h-10 w-10 text-red-600" />
          )}
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Return</p>
            <p className={`text-2xl font-bold mt-1 ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
              {isProfit ? '+' : ''}{parseFloat(analysis.profitLossPercentage).toFixed(2)}%
            </p>
          </div>
          <div className={`text-4xl ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
            {isProfit ? '📈' : '📉'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioSummary

