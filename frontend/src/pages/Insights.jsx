import { useState } from 'react'
import { Sparkles, Clock, MessageSquare } from 'lucide-react'
import { useGenerateInsight, useInsightHistory, useAskQuestion } from '../hooks/useInsights'
import { usePortfolio } from '../hooks/usePortfolio'

function Insights() {
  const [selectedType, setSelectedType] = useState('portfolio')
  const [stockSymbol, setStockSymbol] = useState('')
  const [question, setQuestion] = useState('')
  const [currentInsight, setCurrentInsight] = useState(null)

  const { data: historyData, refetch: refetchHistory } = useInsightHistory(null, 20)
  const { data: portfolioData } = usePortfolio()
  const generateMutation = useGenerateInsight()
  const askMutation = useAskQuestion()

  const insightTypes = [
    { value: 'portfolio', label: 'Portfolio Analysis', description: 'Analyze your entire portfolio' },
    { value: 'stock', label: 'Stock Analysis', description: 'Deep dive into a specific stock' },
    { value: 'technical', label: 'Technical Analysis', description: 'Technical indicators breakdown' },
    { value: 'market', label: 'Market Summary', description: 'Overall market sentiment' },
  ]

  const handleGenerate = async () => {
    if (selectedType === 'stock' || selectedType === 'technical') {
      if (!stockSymbol) {
        alert('Please enter a stock symbol')
        return
      }
    }

    if (selectedType === 'portfolio' && (!portfolioData?.data || portfolioData.data.length === 0)) {
      alert('Your portfolio is empty. Add stocks to generate portfolio insights.')
      return
    }

    try {
      const symbols = (selectedType === 'stock' || selectedType === 'technical') 
        ? [stockSymbol.toUpperCase()] 
        : []
      
      const result = await generateMutation.mutateAsync({ type: selectedType, symbols })
      setCurrentInsight(result.data)
      refetchHistory()
    } catch (error) {
      alert(error.message)
    }
  }

  const handleAsk = async (e) => {
    e.preventDefault()
    if (!question.trim()) return

    try {
      const symbols = stockSymbol ? [stockSymbol.toUpperCase()] : []
      const result = await askMutation.mutateAsync({ question, symbols })
      setCurrentInsight({
        type: 'question',
        insight: `Q: ${result.data.question}\n\nA: ${result.data.answer}`,
        generatedAt: new Date()
      })
      setQuestion('')
      refetchHistory()
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">AI Insights</h1>
        <p className="text-gray-500 mt-1">Get AI-powered analysis and recommendations</p>
      </div>

      {/* Generate Insights */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Generate New Insight</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {insightTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => setSelectedType(type.value)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                selectedType === type.value
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-semibold text-gray-900 mb-1">{type.label}</div>
              <div className="text-sm text-gray-500">{type.description}</div>
            </button>
          ))}
        </div>

        {(selectedType === 'stock' || selectedType === 'technical') && (
          <div className="mb-4">
            <label className="label">Stock Symbol</label>
            <input
              type="text"
              value={stockSymbol}
              onChange={(e) => setStockSymbol(e.target.value.toUpperCase())}
              className="input max-w-xs"
              placeholder="e.g., AAPL"
            />
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={generateMutation.isPending}
          className="btn-primary flex items-center"
        >
          <Sparkles className="h-5 w-5 mr-2" />
          {generateMutation.isPending ? 'Generating...' : 'Generate Insight'}
        </button>
      </div>

      {/* Ask a Question */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <MessageSquare className="h-6 w-6 mr-2" />
          Ask AI a Question
        </h2>
        <form onSubmit={handleAsk} className="space-y-4">
          <div>
            <label className="label">Your Question</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="input min-h-24"
              placeholder="e.g., What are the best performing sectors this week?"
              required
            />
          </div>
          <div>
            <label className="label">Related Stock Symbol (Optional)</label>
            <input
              type="text"
              value={stockSymbol}
              onChange={(e) => setStockSymbol(e.target.value.toUpperCase())}
              className="input max-w-xs"
              placeholder="e.g., AAPL"
            />
          </div>
          <button
            type="submit"
            disabled={askMutation.isPending}
            className="btn-primary"
          >
            {askMutation.isPending ? 'Asking...' : 'Ask Question'}
          </button>
        </form>
      </div>

      {/* Current Insight */}
      {currentInsight && (
        <div className="card bg-gradient-to-r from-primary-50 to-purple-50 border-2 border-primary-200">
          <div className="flex items-center mb-4">
            <Sparkles className="h-6 w-6 text-primary-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Latest Insight</h2>
          </div>
          <div className="bg-white rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                {currentInsight.type}
              </span>
              <span className="text-sm text-gray-500">
                {new Date(currentInsight.generatedAt).toLocaleString()}
              </span>
            </div>
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {currentInsight.insight}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* History */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Clock className="h-6 w-6 mr-2" />
          Recent Insights
        </h2>
        {historyData?.data?.length > 0 ? (
          <div className="space-y-4">
            {historyData.data.map((insight) => (
              <div
                key={insight._id}
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => setCurrentInsight(insight)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="inline-block px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs font-medium">
                      {insight.type}
                    </span>
                    {insight.symbols?.length > 0 && (
                      <span className="text-sm text-gray-600">
                        {insight.symbols.join(', ')}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(insight.generatedAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-sm text-gray-700 line-clamp-2">
                  {insight.insight}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No insights yet. Generate your first insight above!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Insights

