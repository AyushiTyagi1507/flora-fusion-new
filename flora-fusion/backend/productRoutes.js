// ===== Flora Fusion - productRoutes.js =====
// Product endpoints (get, search, filter, create, update, delete)

const express = require('express');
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

// ===== GET /api/products =====
// Get all products with optional filters
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search, sort, page = 1, limit = 12 } = req.query;

    // Build filter object
    let filter = { isActive: true };

    if (category) {
      filter.category = category.toLowerCase();
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    // Search in name and description
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort object
    let sortObj = { createdAt: -1 };
    
    if (sort === 'price-asc') sortObj = { price: 1 };
    else if (sort === 'price-desc') sortObj = { price: -1 };
    else if (sort === 'name-asc') sortObj = { name: 1 };
    else if (sort === 'rating') sortObj = { rating: -1 };

    // Calculate pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, parseInt(limit) || 12);
    const skip = (pageNum - 1) * limitNum;

    // Execute query
    const products = await Product.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum);

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      data: products,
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

// ===== GET /api/products/:id =====
// Get single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({
      success: true,
      data: product
    });

  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ error: 'Invalid product ID' });
    }
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/products/category/:category =====
// Get products by category
router.get('/category/:category', async (req, res) => {
  try {
    const products = await Product.findByCategory(req.params.category);

    res.json({
      success: true,
      category: req.params.category,
      count: products.length,
      data: products
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/products/search/:query =====
// Search products
router.get('/search/:query', async (req, res) => {
  try {
    const products = await Product.searchProducts(req.params.query);

    res.json({
      success: true,
      query: req.params.query,
      count: products.length,
      data: products
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/products/featured =====
// Get featured products
router.get('/featured/all', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 8, 20);
    const products = await Product.getFeatured(limit);

    res.json({
      success: true,
      count: products.length,
      data: products
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== POST /api/products =====
// Create new product (Admin only)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, category, price, stock, description, image } = req.body;

    // Validation
    if (!name || !category || price === undefined || stock === undefined) {
      return res.status(400).json({ 
        error: 'Please provide name, category, price, and stock' 
      });
    }

    // Create product
    const product = new Product({
      name,
      category: category.toLowerCase(),
      price: parseFloat(price),
      stock: parseInt(stock),
      description,
      image,
      isActive: true
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== PUT /api/products/:id =====
// Update product (Admin only)
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, category, price, stock, description, image, isActive } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        ...(name && { name }),
        ...(category && { category: category.toLowerCase() }),
        ...(price !== undefined && { price: parseFloat(price) }),
        ...(stock !== undefined && { stock: parseInt(stock) }),
        ...(description && { description }),
        ...(image && { image }),
        ...(isActive !== undefined && { isActive }),
        updatedAt: new Date()
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== DELETE /api/products/:id =====
// Delete product (Admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Soft delete (set isActive to false)
    product.isActive = false;
    await product.save();

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== GET /api/products/low-stock/all =====
// Get low stock products (Admin only)
router.get('/low-stock/all', verifyToken, isAdmin, async (req, res) => {
  try {
    const threshold = parseInt(req.query.threshold) || 5;
    const products = await Product.getLowStock(threshold);

    res.json({
      success: true,
      threshold,
      count: products.length,
      data: products
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;