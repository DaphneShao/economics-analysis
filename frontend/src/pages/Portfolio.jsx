import { useState } from 'react'
import { Plus, Trash2, Edit2, X } from 'lucide-react'
import { usePortfolio, useAddToPortfolio, useDeleteFromPortfolio, useUpdatePortfolio } from '../hooks/usePortfolio'
import PortfolioSummary from '../components/PortfolioSummary'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#6366f1', '#14b8a6']

function Portfolio() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    symbol: '',
    name: '',
    quantity: '',
    purchasePrice: '',
    purchaseDate: new Date().toISOString().split('T')[0]
  })

  const { data, isLoading } = usePortfolio()
  const addMutation = useAddToPortfolio()
  const deleteMutation = useDeleteFromPortfolio()
  const updateMutation = useUpdatePortfolio()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          data: {
            quantity: parseFloat(formData.quantity),
            purchasePrice: parseFloat(formData.purchasePrice),
            purchaseDate: formData.purchaseDate
          }
        })
        setEditingId(null)
      } else {
        await addMutation.mutateAsync({
          ...formData,
          quantity: parseFloat(formData.quantity),
          purchasePrice: parseFloat(formData.purchasePrice)
        })
      }

      setFormData({
        symbol: '',
        name: '',
        quantity: '',
        purchasePrice: '',
        purchaseDate: new Date().toISOString().split('T')[0]
      })
      setShowAddForm(false)
    } catch (error) {
      alert(error.message)
    }
  }

  const handleEdit = (holding) => {
    setFormData({
      symbol: holding.symbol,
      name: holding.name,
      quantity: holding.quantity.toString(),
      purchasePrice: holding.purchasePrice.toString(),
      purchaseDate: new Date(holding.purchaseDate).toISOString().split('T')[0]
    })
    setEditingId(holding._id)
    setShowAddForm(true)
  }

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to remove this from your portfolio?')) {
      await deleteMutation.mutateAsync(id)
    }
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingId(null)
    setFormData({
      symbol: '',
      name: '',
      quantity: '',
      purchasePrice: '',
      purchaseDate: new Date().toISOString().split('T')[0]
    })
  }

  // Prepare chart data
  const chartData = data?.data?.map((holding, index) => ({
    name: holding.symbol,
    value: holding.quantity * holding.currentPrice,
    color: COLORS[index % COLORS.length]
  })) || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Portfolio</h1>
          <p className="text-gray-500 mt-1">Manage your investments</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center"
        >
          {showAddForm ? <X className="h-5 w-5 mr-2" /> : <Plus className="h-5 w-5 mr-2" />}
          {showAddForm ? 'Cancel' : 'Add Stock'}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Holding' : 'Add to Portfolio'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Symbol</label>
                <input
                  type="text"
                  value={formData.symbol}
                  onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
                  className="input"
                  placeholder="e.g., AAPL"
                  required
                  disabled={editingId !== null}
                />
              </div>
              <div>
                <label className="label">Company Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                  placeholder="e.g., Apple Inc."
                  required
                  disabled={editingId !== null}
                />
              </div>
              <div>
                <label className="label">Quantity</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="input"
                  placeholder="0"
                  required
                />
              </div>
              <div>
                <label className="label">Purchase Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.purchasePrice}
                  onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                  className="input"
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <label className="label">Purchase Date</label>
                <input
                  type="date"
                  value={formData.purchaseDate}
                  onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
                  className="input"
                  required
                />
              </div>
            </div>
            <div className="flex space-x-2">
              <button type="submit" className="btn-primary" disabled={addMutation.isPending || updateMutation.isPending}>
                {addMutation.isPending || updateMutation.isPending ? 'Saving...' : editingId ? 'Update' : 'Add to Portfolio'}
              </button>
              <button type="button" onClick={handleCancel} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Portfolio Summary */}
      <PortfolioSummary />

      {/* Allocation Chart */}
      {chartData.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Portfolio Allocation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Holdings Table */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Holdings</h3>
        {isLoading ? (
          <p className="text-gray-500">Loading...</p>
        ) : data?.data?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Symbol</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Quantity</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Purchase Price</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Current Price</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Total Value</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">P/L</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((holding) => {
                  const totalValue = holding.quantity * holding.currentPrice
                  const totalCost = holding.quantity * holding.purchasePrice
                  const profitLoss = totalValue - totalCost
                  const profitLossPercent = (profitLoss / totalCost) * 100
                  const isProfit = profitLoss >= 0

                  return (
                    <tr key={holding._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <div className="font-medium text-gray-900">{holding.symbol}</div>
                          <div className="text-sm text-gray-500">{holding.name}</div>
                        </div>
                      </td>
                      <td className="py-3 px-4">{holding.quantity}</td>
                      <td className="py-3 px-4 text-right">${holding.purchasePrice.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right">${holding.currentPrice?.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-medium">${totalValue.toFixed(2)}</td>
                      <td className={`py-3 px-4 text-right font-semibold ${isProfit ? 'text-green-600' : 'text-red-600'}`}>
                        <div>{isProfit ? '+' : ''}${profitLoss.toFixed(2)}</div>
                        <div className="text-sm">({isProfit ? '+' : ''}{profitLossPercent.toFixed(2)}%)</div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => handleEdit(holding)}
                            className="p-2 text-primary-600 hover:bg-primary-50 rounded"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(holding._id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No holdings yet. Add your first stock to get started!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Portfolio

