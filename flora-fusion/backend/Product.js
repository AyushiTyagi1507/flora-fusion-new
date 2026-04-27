// ===== Flora Fusion - Product.js =====
// Product model for MongoDB

const mongoose = require('mongoose');

// Define Product schema
const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxlength: 100,
    unique: true
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  category: {
    type: String,
    required: true,
    enum: ['plants', 'pots', 'accessories'],
    lowercase: true
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price cannot be negative']
  },
  originalPrice: {
    type: Number,
    min: [0, 'Original price cannot be negative']
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Stock cannot be negative']
  },
  image: {
    type: String,
    required: false
  },
  images: {
    type: [String],
    default: []
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  sku: {
    type: String,
    unique: true,
    sparse: true
  },
  careInstructions: {
    waterFrequency: String,
    lightRequirement: String,
    temperature: String,
    humidity: String
  },
  benefits: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// ===== Indexes for Performance =====
ProductSchema.index({ category: 1 });
ProductSchema.index({ name: 'text', description: 'text' });
ProductSchema.index({ price: 1 });

// ===== Instance Methods =====

// Check if product is in stock
ProductSchema.methods.isInStock = function() {
  return this.stock > 0;
};

// Get discount percentage
ProductSchema.methods.getDiscount = function() {
  if (!this.originalPrice) return 0;
  return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
};

// Reduce stock
ProductSchema.methods.reduceStock = async function(quantity) {
  if (this.stock < quantity) {
    throw new Error('Insufficient stock');
  }
  this.stock -= quantity;
  await this.save();
  return this.stock;
};

// Increase stock
ProductSchema.methods.increaseStock = async function(quantity) {
  this.stock += quantity;
  await this.save();
  return this.stock;
};

// ===== Static Methods =====

// Find by category
ProductSchema.statics.findByCategory = function(category) {
  return this.find({ category, isActive: true });
};

// Search products
ProductSchema.statics.searchProducts = function(query) {
  return this.find(
    { $text: { $search: query } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });
};

// Get featured products
ProductSchema.statics.getFeatured = function(limit = 8) {
  return this.find({ isActive: true })
    .sort({ rating: -1, reviews: -1 })
    .limit(limit);
};

// Get low stock products
ProductSchema.statics.getLowStock = function(threshold = 5) {
  return this.find({ 
    stock: { $lte: threshold, $gt: 0 },
    isActive: true
  });
};

// Create and export Product model
const Product = mongoose.model('Product', ProductSchema);

module.exports = Product;