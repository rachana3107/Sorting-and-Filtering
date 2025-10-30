const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Indexes for optimization
productSchema.index({ name: 'text', category: 'text' });
productSchema.index({ createdAt: 1 });
productSchema.index({ price: 1 });

module.exports = mongoose.model('Product', productSchema);
