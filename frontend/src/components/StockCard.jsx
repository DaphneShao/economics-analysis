import { TrendingUp, TrendingDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function StockCard({ stock }) {
  const navigate = useNavigate()
  const isPositive = stock.change >= 0

  return (
    <div
      onClick={() => navigate(`/stock/${stock.symbol}`)}
      className="card cursor-pointer hover:shadow-lg transition-shadow"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{stock.symbol}</h3>
          <p className="text-sm text-gray-500">{stock.name || 'Stock'}</p>
        </div>
        <div className={`flex items-center ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? (
            <TrendingUp className="h-5 w-5" />
          ) : (
            <TrendingDown className="h-5 w-5" />
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <span className="text-3xl font-bold text-gray-900">
            ${stock.price?.toFixed(2)}
          </span>
          <div className={`text-right ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            <div className="font-semibold">
              {isPositive ? '+' : ''}${stock.change?.toFixed(2)}
            </div>
            <div className="text-sm">
              {isPositive ? '+' : ''}{stock.changePercent?.toFixed(2)}%
            </div>
          </div>
        </div>

        {stock.volume && (
          <div className="text-sm text-gray-500 pt-2 border-t border-gray-200">
            Volume: {stock.volume?.toLocaleString()}
          </div>
        )}
      </div>
    </div>
  )
}

export default StockCard

