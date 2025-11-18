const mongoose = require('mongoose');

const aiInsightSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['stock', 'portfolio', 'market', 'technical'],
    index: true
  },
  symbols: [{
    type: String,
    uppercase: true,
    trim: true
  }],
  insight: {
    type: String,
    required: true
  },
  generatedAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Index for querying recent insights
aiInsightSchema.index({ generatedAt: -1 });
aiInsightSchema.index({ type: 1, generatedAt: -1 });

module.exports = mongoose.model('AIInsight', aiInsightSchema);

