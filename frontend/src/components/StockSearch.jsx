import { useState } from 'react'
import { Search } from 'lucide-react'
import { useStockSearch } from '../hooks/useStocks'
import { useNavigate } from 'react-router-dom'

function StockSearch() {
  const [query, setQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const { data, isLoading } = useStockSearch(query)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    const value = e.target.value
    setQuery(value)
    setShowResults(value.length > 0)
  }

  const handleSelectStock = (symbol) => {
    navigate(`/stock/${symbol}`)
    setQuery('')
    setShowResults(false)
  }

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Search stocks (e.g., AAPL, TSLA, GOOGL)..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {showResults && (
        <div className="absolute z-10 w-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-gray-500">Searching...</div>
          ) : data?.data?.length > 0 ? (
            <div className="py-2">
              {data.data.map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => handleSelectStock(stock.symbol)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">{stock.symbol}</div>
                  <div className="text-sm text-gray-500">{stock.name}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    {stock.type} • {stock.region}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-gray-500">
              No results found
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default StockSearch

