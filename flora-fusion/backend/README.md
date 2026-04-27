# 🌿 Flora Fusion - Complete Backend Package

## 📦 What You've Received

A complete, production-ready Node.js/Express backend for the Flora Fusion plant e-commerce platform with MongoDB database integration.

---

## 📂 Files Included

### 1. **Configuration Files**

#### `package.json`
- Project metadata and dependencies
- Scripts for running the server
- All required npm packages listed

#### `.env.example`
- Template for environment variables
- Copy to `.env` and fill in your values
- Keep `.env` secret (don't commit to Git)

#### `.gitignore`
- Files to exclude from version control
- Protects sensitive data

### 2. **Server Files**

#### `server.js` ⭐ (Main Entry Point)
- Express server configuration
- Middleware setup (CORS, JSON parsing)
- Route registration
- Error handling
- Server startup code

**Key Features:**
```javascript
- CORS enabled for frontend communication
- JSON request/response parsing
- Health check endpoint (/api/health)
- Global error handler
- Graceful shutdown
```

#### `db.js`
- MongoDB connection setup
- Connection management utilities
- Database helper functions

**Key Functions:**
```javascript
- connect()           // Connect to MongoDB
- disconnect()        // Disconnect from DB
- isConnected()       // Check connection status
- clearDatabase()     // Clear all data (use carefully!)
```

### 3. **Database Models**

#### `User.js`
- User schema with fields:
  - name, email, password, phone
  - address (street, city, state, pincode)
  - role (customer/admin)
  - timestamps

**Methods:**
```javascript
- comparePassword()   // Verify login password
- toJSON()           // Return user without password
- findByEmail()      // Static method to find user
- createUser()       // Create new user with validation
```

#### `Product.js`
- Product schema with fields:
  - name, description, category
  - price, stock, rating
  - images, SKU, care instructions
  - Active status

**Methods:**
```javascript
- isInStock()        // Check if product available
- getDiscount()      // Calculate discount %
- reduceStock()      // Decrease stock after purchase
- increaseStock()    // Increase stock when order cancelled
- findByCategory()   // Find products in category
- searchProducts()   // Full-text search
- getFeatured()      // Get top-rated products
- getLowStock()      // Alert for low inventory
```

#### `Order.js`
- Order schema with:
  - Order items (products in order)
  - Pricing (subtotal, tax, shipping, total)
  - Shipping address
  - Payment details
  - Order status tracking

**Methods:**
```javascript
- calculateTotal()      // Calculate final price
- getSummary()         // Get order brief info
- updateStatus()       // Change order status
- markAsPaid()         // Record payment
- getUserOrders()      // Get user's order history
- getByStatus()        // Filter orders by status
- getSalesRevenue()    // Analytics method
```

### 4. **API Routes**

#### `authRoutes.js`
**Endpoints:**
```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login user
POST   /api/auth/logout            Logout
GET    /api/auth/profile           Get user profile
PUT    /api/auth/profile           Update profile
POST   /api/auth/change-password   Change password
```

**Includes:**
- JWT token generation
- Token verification middleware
- Password hashing with bcryptjs
- Input validation

#### `productRoutes.js`
**Endpoints:**
```
GET    /api/products               Get all products (with filters)
GET    /api/products/:id           Get single product
GET    /api/products/category/:cat Get products by category
GET    /api/products/search/:query Search products
GET    /api/products/featured/all  Get featured products
POST   /api/products               Create product (admin)
PUT    /api/products/:id           Update product (admin)
DELETE /api/products/:id           Delete product (admin)
GET    /api/products/low-stock/all Get low stock items (admin)
```

**Features:**
- Pagination support
- Price range filtering
- Full-text search
- Category filtering
- Sorting (price, name, rating)
- Admin-only operations

#### `orderRoutes.js`
**Endpoints:**
```
POST   /api/orders                 Create order
GET    /api/orders                 Get user's orders
GET    /api/orders/:id             Get order details
PUT    /api/orders/:id/status      Update status (admin)
POST   /api/orders/:id/payment     Record payment
PUT    /api/orders/:id/cancel      Cancel order
GET    /api/orders/admin/all       Get all orders (admin)
GET    /api/orders/admin/analytics Get sales analytics (admin)
```

**Features:**
- Stock verification before order
- Automatic stock reduction
- Tax calculation (5% GST)
- Free shipping above ₹999
- Payment tracking
- Order status workflow
- Sales analytics

### 5. **Documentation Files**

#### `FLORA_FUSION_BACKEND_SETUP.md` 📖
Complete step-by-step setup guide including:
- Prerequisites installation
- Project structure explanation
- Database setup (local & cloud)
- Environment configuration
- How to run the server
- Troubleshooting tips
- Testing checklist

#### `API_TESTING_GUIDE.md` 📋
Comprehensive API testing guide with:
- curl command examples for all endpoints
- Postman setup instructions
- Response examples
- Error code reference
- Tips for testing
- Common issues and solutions

---

## 🚀 Quick Start (5 minutes)

### Step 1: Extract Files
```bash
mkdir flora-fusion-backend
cd flora-fusion-backend
# Copy all files here
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Setup Environment
```bash
# Copy example to actual
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# Windows: notepad .env
# Mac: nano .env
# Linux: vi .env
```

### Step 4: Start Server
```bash
npm run dev
```

You should see:
```
╔═════════════════════════════════════╗
║   🌿 Flora Fusion API Server 🌿    ║
║   Running on http://localhost:5000   ║
╚═════════════════════════════════════╝
```

### Step 5: Test
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Flora Fusion API is running",
  "timestamp": "2024-04-27T..."
}
```

---

## 📊 Database Structure

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: {
    street, city, state, pincode, landmark
  },
  role: "customer" | "admin",
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String (unique),
  category: "plants" | "pots" | "accessories",
  price: Number,
  originalPrice: Number (optional),
  stock: Number,
  description: String,
  image: String (URL),
  rating: Number (0-5),
  reviews: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  orderId: String (unique, auto-generated),
  userId: ObjectId (ref to User),
  items: [
    {
      productId: ObjectId,
      name: String,
      price: Number,
      quantity: Number,
      category: String
    }
  ],
  subtotal: Number,
  tax: Number (5% GST),
  shipping: Number,
  total: Number,
  shippingAddress: {
    firstName, lastName, email, phone,
    street, city, state, pincode, landmark
  },
  payment: {
    method: "razorpay" | "cod",
    status: "pending" | "completed" | "failed",
    transactionId: String,
    paymentDate: Date
  },
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled",
  trackingNumber: String,
  estimatedDelivery: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔐 Security Features

1. **Password Hashing**
   - Uses bcryptjs with salt rounds
   - Passwords never stored in plain text

2. **JWT Authentication**
   - Secure token-based authentication
   - 30-day token expiration
   - Token verification on protected routes

3. **Input Validation**
   - Email format validation
   - Password strength requirements
   - Type checking for all inputs

4. **Access Control**
   - Admin-only endpoints
   - User owns their orders
   - Role-based authorization

5. **Environment Variables**
   - Secrets not hardcoded
   - `.env` in `.gitignore`
   - Example provided

---

## 🧪 Testing APIs

### Without Postman (using curl)
All commands provided in `API_TESTING_GUIDE.md`

Example:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'
```

### With Postman (Recommended)
1. Download Postman: https://www.postman.com/downloads/
2. Follow setup in `API_TESTING_GUIDE.md`
3. Import example requests
4. Set environment variables
5. Test all endpoints

---

## 🔄 Frontend Integration

Update `frontend/js/app.js`:

```javascript
const API_BASE = 'http://localhost:5000/api';
```

The frontend code already handles:
- Token storage in localStorage
- Bearer token in headers
- Error handling
- Toast notifications

No changes needed if both run on localhost!

---

## 📈 Scalability Notes

### For Production:
1. **Database**
   - Use MongoDB Atlas (cloud) instead of local
   - Enable automatic backups
   - Set up replication

2. **Server**
   - Deploy to Heroku, AWS, DigitalOcean, or Vercel
   - Use environment variables for secrets
   - Enable HTTPS/SSL

3. **Performance**
   - Add caching (Redis)
   - Implement rate limiting
   - Add database indexes
   - Use CDN for images

4. **Monitoring**
   - Set up error logging (Sentry)
   - Monitor server performance
   - Track API usage
   - Set up alerts

---

## 📚 Next Steps

1. ✅ Read `FLORA_FUSION_BACKEND_SETUP.md`
2. ✅ Install dependencies: `npm install`
3. ✅ Configure `.env` file
4. ✅ Start server: `npm run dev`
5. ✅ Test APIs using guide
6. ✅ Connect frontend
7. ✅ Add test data
8. ✅ Deploy when ready

---

## 🆘 Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:** Run `npm install`

### Issue: "Connection refused" (MongoDB)
**Solution:** 
- Check MongoDB is running
- Verify `MONGODB_URI` in `.env`
- Use MongoDB Atlas if local doesn't work

### Issue: "Port 5000 already in use"
**Solution:** Change PORT in `.env` (5001, 5002, etc.)

### Issue: CORS error in frontend
**Solution:** Add frontend URL to `CORS_ORIGIN` in `.env`

### Issue: JWT token invalid
**Solution:** 
- Check `JWT_SECRET` in `.env`
- Ensure token not expired
- Restart server after changing secret

---

## 📞 Support Resources

- **Node.js Docs:** https://nodejs.org/docs/
- **Express.js:** https://expressjs.com/
- **MongoDB:** https://docs.mongodb.com/
- **Mongoose:** https://mongoosejs.com/
- **JWT:** https://jwt.io/

---

## 📝 File Checklist

- [ ] `server.js` - Main server file
- [ ] `db.js` - Database connection
- [ ] `User.js` - User model
- [ ] `Product.js` - Product model
- [ ] `Order.js` - Order model
- [ ] `authRoutes.js` - Auth endpoints
- [ ] `productRoutes.js` - Product endpoints
- [ ] `orderRoutes.js` - Order endpoints
- [ ] `package.json` - Dependencies
- [ ] `.env` - Configuration (create from example)
- [ ] `.gitignore` - Git ignore rules
- [ ] `FLORA_FUSION_BACKEND_SETUP.md` - Setup guide
- [ ] `API_TESTING_GUIDE.md` - API reference

---

## 🎉 You're Ready!

Your Flora Fusion backend is complete and ready to use. 

**Next:** Connect your frontend and start building! 🌿

Questions? Check the setup guide or API testing guide first!

---

**Happy Coding! 🚀**