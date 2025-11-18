const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
    uppercase: true,
    trim: true
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  purchasePrice: {
    type: Number,
    required: true,
    min: 0
  },
  purchaseDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  currentPrice: {
    type: Number,
    default: 0
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Virtual for total value
portfolioSchema.virtual('totalValue').get(function() {
  return this.quantity * this.currentPrice;
});

// Virtual for total cost
portfolioSchema.virtual('totalCost').get(function() {
  return this.quantity * this.purchasePrice;
});

// Virtual for profit/loss
portfolioSchema.virtual('profitLoss').get(function() {
  return (this.currentPrice - this.purchasePrice) * this.quantity;
});

// Virtual for profit/loss percentage
portfolioSchema.virtual('profitLossPercentage').get(function() {
  if (this.purchasePrice === 0) return 0;
  return ((this.currentPrice - this.purchasePrice) / this.purchasePrice) * 100;
});

portfolioSchema.set('toJSON', { virtuals: true });
portfolioSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);

