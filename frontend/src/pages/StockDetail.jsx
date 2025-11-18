import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, TrendingUp, TrendingDown, Plus } from 'lucide-react'
import { useStockQuote, useStockHistory, useStockIndicators } from '../hooks/useStocks'
import { useAddToPortfolio } from '../hooks/usePortfolio'
import StockChart from '../components/StockChart'

function StockDetail() {
  const { symbol } = useParams()
  const navigate = useNavigate()
  const [range, setRange] = useState('1M')
  const [showAddForm, setShowAddForm] = useState(false)
  const [quantity, setQuantity] = useState('')

  const { data: quoteData, isLoading: quoteLoading } = useStockQuote(symbol)
  const { data: historyData, isLoading: historyLoading } = useStockHistory(symbol, range)
  const { data: indicatorsData } = useStockIndicators(symbol)
  const addMutation = useAddToPortfolio()

  const ranges = ['1D', '1W', '1M', '3M', '1Y']

  const handleAddToPortfolio = async (e) => {
    e.preventDefault()
    if (!quantity || !quoteData?.data) return

    try {
      await addMutation.mutateAsync({
        symbol: quoteData.data.symbol,
        name: symbol, // In production, fetch actual company name
        quantity: parseFloat(quantity),
        purchasePrice: quoteData.data.price,
        purchaseDate: new Date()
      })
      setShowAddForm(false)
      setQuantity('')
      alert('Added to portfolio successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  if (quoteLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading stock data...</p>
      </div>
    )
  }

  if (!quoteData?.data) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Stock not found</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          Back to Dashboard
        </button>
      </div>
    )
  }

  const quote = quoteData.data
  const isPositive = quote.change >= 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{quote.symbol}</h1>
            <p className="text-gray-500 mt-1">Stock Details</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add to Portfolio
          </button>
        </div>
      </div>

      {/* Add to Portfolio Form */}
      {showAddForm && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Add to Portfolio</h3>
          <form onSubmit={handleAddToPortfolio} className="flex items-end space-x-4">
            <div className="flex-1">
              <label className="label">Quantity</label>
              <input
                type="number"
                step="0.01"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="input"
                placeholder="Number of shares"
                required
              />
            </div>
            <div className="flex-1">
              <label className="label">Price per Share</label>
              <input
                type="text"
                value={`$${quote.price.toFixed(2)}`}
                className="input bg-gray-50"
                disabled
              />
            </div>
            <button type="submit" className="btn-primary" disabled={addMutation.isPending}>
              {addMutation.isPending ? 'Adding...' : 'Add'}
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {/* Price Card */}
      <div className="card">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-4xl font-bold text-gray-900 mb-2">
              ${quote.price.toFixed(2)}
            </div>
            <div className={`flex items-center text-lg font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <TrendingUp className="h-5 w-5 mr-2" /> : <TrendingDown className="h-5 w-5 mr-2" />}
              {isPositive ? '+' : ''}${quote.change.toFixed(2)} ({isPositive ? '+' : ''}{quote.changePercent.toFixed(2)}%)
            </div>
          </div>
          <div className="text-right text-sm text-gray-500">
            <div>Volume: {quote.volume?.toLocaleString()}</div>
            <div>Last Updated: {quote.latestTradingDay}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div>
            <div className="text-sm text-gray-500">Open</div>
            <div className="text-lg font-semibold">${quote.open?.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">High</div>
            <div className="text-lg font-semibold">${quote.high?.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Low</div>
            <div className="text-lg font-semibold">${quote.low?.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Prev Close</div>
            <div className="text-lg font-semibold">${quote.previousClose?.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Price Chart</h2>
          <div className="flex space-x-2">
            {ranges.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  range === r
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        {historyLoading ? (
          <div className="card h-80 flex items-center justify-center">
            <p className="text-gray-500">Loading chart...</p>
          </div>
        ) : (
          <StockChart data={historyData?.data} />
        )}
      </div>

      {/* Technical Indicators */}
      {indicatorsData?.data?.indicators && (
        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Technical Indicators</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {indicatorsData.data.indicators.sma20 && (
              <div>
                <div className="text-sm text-gray-500">SMA (20)</div>
                <div className="text-lg font-semibold">${indicatorsData.data.indicators.sma20}</div>
              </div>
            )}
            {indicatorsData.data.indicators.sma50 && (
              <div>
                <div className="text-sm text-gray-500">SMA (50)</div>
                <div className="text-lg font-semibold">${indicatorsData.data.indicators.sma50}</div>
              </div>
            )}
            {indicatorsData.data.indicators.ema12 && (
              <div>
                <div className="text-sm text-gray-500">EMA (12)</div>
                <div className="text-lg font-semibold">${indicatorsData.data.indicators.ema12}</div>
              </div>
            )}
            {indicatorsData.data.indicators.ema26 && (
              <div>
                <div className="text-sm text-gray-500">EMA (26)</div>
                <div className="text-lg font-semibold">${indicatorsData.data.indicators.ema26}</div>
              </div>
            )}
            {indicatorsData.data.indicators.rsi && (
              <div>
                <div className="text-sm text-gray-500">RSI (14)</div>
                <div className="text-lg font-semibold">{indicatorsData.data.indicators.rsi}</div>
              </div>
            )}
            {indicatorsData.data.indicators.macd && (
              <div>
                <div className="text-sm text-gray-500">MACD</div>
                <div className="text-lg font-semibold">{indicatorsData.data.indicators.macd.macd}</div>
              </div>
            )}
            {indicatorsData.data.indicators.bollingerBands && (
              <>
                <div>
                  <div className="text-sm text-gray-500">BB Upper</div>
                  <div className="text-lg font-semibold">${indicatorsData.data.indicators.bollingerBands.upper}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">BB Lower</div>
                  <div className="text-lg font-semibold">${indicatorsData.data.indicators.bollingerBands.lower}</div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default StockDetail

