// ===== Flora Fusion - orderRoutes.js =====
// Order endpoints (create, get, update status, track)

const express = require('express');
const Order = require('./Order');
const Product = require('./Product');
const { verifyToken } = require('./authRoutes');
const User = require('./User');

const router = express.Router();

// ===== Middleware: Check if Admin =====
const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===== POST /api/orders =====
// Create a new order
router.post('/', verifyToken, async (req, res) => {
  try {
    const { items, shippingAddress, payment } = req.body;

    // Validation
    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city) {
      return res.status(400).json({ error: 'Please provide complete shipping address' });
    }

    if (!payment || !payment.method) {
      return res.status(400).json({ error: 'Please select a payment method' });
    }

    // Verify product stock and build order items
    const orderItems = [];
    
    for (const item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return res.status(404).json({ 
          error: `Product ${item.productId} not found` 
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${product.name}` 
        });
      }

      orderItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        category: product.category
      });
    }

    // Create order
    const order = new Order({
      userId: req.userId,
      items: orderItems,
      shippingAddress,
      payment: {
        method: payment.method,
        status: 'pending'
      }
    });

    // Calculate total
    order.calculateTotal();

    // Save order
    await order.save();

    // Reduce product stock
    for (const item of orderItems) {
      const product = await Product.findById(item.productId);
      await product.reduceStock(item.quantity);
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order
    });

  } catch (err) {
    console.error('Order creation error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/orders =====
// Get current user's orders
router.get('/', verifyToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let filter = { userId: req.userId };
    
    if (status) {
      filter.status = status;
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit) || 10);
    const skip = (pageNum - 1) * limitNum;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .populate('items.productId', 'name image category');

    const total = await Order.countDocuments(filter);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/orders/:id =====
// Get order details by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.productId', 'name image category')
      .populate('userId', 'name email phone');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check if user is owner or admin
    const user = await User.findById(req.userId);
    if (order.userId._id.toString() !== req.userId && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({
      success: true,
      data: order
    });

  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ error: 'Invalid order ID' });
    }
    res.status(500).json({ error: err.message });
  }
});

// ===== PUT /api/orders/:id/status =====
// Update order status (Admin only)
router.put('/:id/status', verifyToken, isAdmin, async (req, res) => {
  try {
    const { status, trackingNumber } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Please provide order status' });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Update status
    await order.updateStatus(status);

    // Update tracking number if provided
    if (trackingNumber) {
      order.trackingNumber = trackingNumber;
      await order.save();
    }

    res.json({
      success: true,
      message: 'Order status updated',
      data: order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== POST /api/orders/:id/payment =====
// Mark order as paid
router.post('/:id/payment', verifyToken, async (req, res) => {
  try {
    const { transactionId } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check if user is owner
    if (order.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Mark as paid
    await order.markAsPaid(transactionId || 'manual-payment');

    // Automatically confirm order
    await order.updateStatus('confirmed');

    res.json({
      success: true,
      message: 'Payment recorded successfully',
      data: order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== PUT /api/orders/:id/cancel =====
// Cancel order (user or admin)
router.put('/:id/cancel', verifyToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check access
    const user = await User.findById(req.userId);
    if (order.userId.toString() !== req.userId && user.role !== 'admin') {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Can only cancel pending or confirmed orders
    if (!['pending', 'confirmed'].includes(order.status)) {
      return res.status(400).json({ 
        error: `Cannot cancel order with status: ${order.status}` 
      });
    }

    // Restore product stock
    for (const item of order.items) {
      const product = await Product.findById(item.productId);
      if (product) {
        await product.increaseStock(item.quantity);
      }
    }

    // Update order status
    await order.updateStatus('cancelled');

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: order
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/orders/admin/all =====
// Get all orders (Admin only)
router.get('/admin/all', verifyToken, isAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    let filter = {};
    
    if (status) {
      filter.status = status;
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit) || 20);
    const skip = (pageNum - 1) * limitNum;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .populate('userId', 'name email phone');

    const total = await Order.countDocuments(filter);

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/orders/admin/analytics =====
// Get sales analytics (Admin only)
router.get('/admin/analytics', verifyToken, isAdmin, async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    
    const revenue = await Order.getSalesRevenue(days);
    
    const orderStatusCount = await Order.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        revenue: revenue[0] || { totalRevenue: 0, totalOrders: 0, avgOrderValue: 0 },
        orderStatus: orderStatusCount,
        period: `${days} days`
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;