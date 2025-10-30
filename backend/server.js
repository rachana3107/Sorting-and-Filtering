const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/advanced_filtering', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const Product = require('./models/Product');

// API endpoint with filters
app.get('/api/products', async (req, res) => {
  const { search, startDate, endDate, sortBy, sortOrder, page = 1, limit = 10 } = req.query;

  let matchStage = {};
  if (search) {
    matchStage.$or = [
      { name: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
    ];
  }
  if (startDate || endDate) {
    matchStage.createdAt = {};
    if (startDate) matchStage.createdAt.$gte = new Date(startDate);
    if (endDate) matchStage.createdAt.$lte = new Date(endDate);
  }

  let sortStage = {};
  if (sortBy) {
    sortStage[sortBy] = sortOrder === 'desc' ? -1 : 1;
  } else {
    sortStage.createdAt = -1; // default sort by newest
  }

  const skip = (page - 1) * limit;

  try {
    const pipeline = [
      { $match: matchStage },
      { $sort: sortStage },
      { $skip: skip },
      { $limit: parseInt(limit) },
    ];

    const products = await Product.aggregate(pipeline);
    const total = await Product.countDocuments(matchStage);

    res.json({
      products,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
