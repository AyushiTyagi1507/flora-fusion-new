// ===== Flora Fusion - Order.js =====
// Order model for MongoDB

const mongoose = require('mongoose');

// Define Order Item schema (items in cart)
const OrderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  name: String,
  price: Number,
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  category: String
});

// Define Order schema
const OrderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    unique: true,
    default: () => 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: [OrderItemSchema],
  
  // Pricing
  subtotal: {
    type: Number,
    required: true,
    default: 0
  },
  tax: {
    type: Number,
    required: true,
    default: 0
  },
  shipping: {
    type: Number,
    default: 0
  },
  total: {
    type: Number,
    required: true,
    default: 0
  },
  
  // Shipping Address
  shippingAddress: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    pincode: String,
    landmark: String
  },
  
  // Payment Details
  payment: {
    method: {
      type: String,
      enum: ['razorpay', 'cod', 'card', 'upi'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    transactionId: String,
    paymentDate: Date
  },
  
  // Order Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  
  // Tracking
  trackingNumber: String,
  estimatedDelivery: Date,
  
  // Metadata
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// ===== Indexes =====
OrderSchema.index({ userId: 1, createdAt: -1 });
OrderSchema.index({ orderId: 1 });
OrderSchema.index({ status: 1 });

// ===== Instance Methods =====

// Calculate total
OrderSchema.methods.calculateTotal = function() {
  this.subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  this.tax = Math.round(this.subtotal * 0.05); // 5% GST
  this.shipping = this.subtotal >= 999 ? 0 : 50; // Free shipping above ₹999
  this.total = this.subtotal + this.tax + this.shipping;
  return this.total;
};

// Get order summary
OrderSchema.methods.getSummary = function() {
  return {
    orderId: this.orderId,
    date: this.createdAt,
    total: this.total,
    status: this.status,
    itemCount: this.items.reduce((sum, item) => sum + item.quantity, 0)
  };
};

// Update order status
OrderSchema.methods.updateStatus = async function(newStatus) {
  const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  
  if (!validStatuses.includes(newStatus)) {
    throw new Error(`Invalid status: ${newStatus}`);
  }
  
  this.status = newStatus;
  this.updatedAt = new Date();
  
  if (newStatus === 'shipped') {
    this.estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000); // 5 days
  }
  
  await this.save();
  return this;
};

// Mark as paid
OrderSchema.methods.markAsPaid = async function(transactionId) {
  this.payment.status = 'completed';
  this.payment.transactionId = transactionId;
  this.payment.paymentDate = new Date();
  await this.save();
  return this;
};

// ===== Static Methods =====

// Get user's orders
OrderSchema.statics.getUserOrders = function(userId) {
  return this.find({ userId })
    .populate('userId', 'name email')
    .sort({ createdAt: -1 });
};

// Get recent orders (admin)
OrderSchema.statics.getRecentOrders = function(limit = 10) {
  return this.find()
    .populate('userId', 'name email')
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Get orders by status
OrderSchema.statics.getByStatus = function(status) {
  return this.find({ status })
    .populate('userId', 'name email')
    .sort({ createdAt: -1 });
};

// Get sales revenue
OrderSchema.statics.getSalesRevenue = async function(days = 30) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  
  return this.aggregate([
    {
      $match: {
        createdAt: { $gte: date },
        'payment.status': 'completed'
      }
    },
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: '$total' },
        totalOrders: { $sum: 1 },
        avgOrderValue: { $avg: '$total' }
      }
    }
  ]);
};

// Create and export Order model
const Order = mongoose.model('Order', OrderSchema);

module.exports = Order;