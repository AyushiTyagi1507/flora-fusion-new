# 🌿 Flora Fusion Backend - Quick Reference Guide

## 📦 Complete Package Contents

```
📁 flora-fusion-backend/
├── 📄 README.md ⭐ START HERE
├── 📄 FLORA_FUSION_BACKEND_SETUP.md (Complete setup guide)
├── 📄 API_TESTING_GUIDE.md (API examples & curl commands)
├── 📄 QUICK_REFERENCE.md (This file)
│
├── 🔧 Configuration Files:
│   ├── package.json (Dependencies)
│   ├── .env.example (Copy to .env and edit)
│   └── .gitignore (Don't commit secrets)
│
├── 📡 Main Server:
│   └── server.js (Express setup & routes)
│
├── 🗄️ Database:
│   ├── db.js (MongoDB connection)
│   ├── User.js (User model)
│   ├── Product.js (Product model)
│   └── Order.js (Order model)
│
└── 🛣️ API Routes:
    ├── authRoutes.js (Login/Register/Profile)
    ├── productRoutes.js (Products CRUD)
    └── orderRoutes.js (Orders CRUD)
```

---

## ⚡ 3-Step Setup

### Step 1: Prepare
```bash
npm install
cp .env.example .env
# Edit .env with your MongoDB URI & JWT secret
```

### Step 2: Start
```bash
npm run dev
```

### Step 3: Test
```bash
curl http://localhost:5000/api/health
```

Expected output:
```json
{"status":"OK","message":"Flora Fusion API is running"}
```

---

## 🔑 Key Concepts

### Authentication Flow
```
User Registration/Login
        ↓
Server validates & hashes password
        ↓
Generate JWT token
        ↓
Send to frontend (stored in localStorage)
        ↓
Frontend sends token with each request
        ↓
Server verifies token & allows access
```

### Order Creation Flow
```
User adds items to cart
        ↓
User submits order with shipping & payment info
        ↓
Server verifies product stock
        ↓
Reduce stock for each item
        ↓
Create order in database
        ↓
Send confirmation
```

### Database Structure
```
Users ←→ Orders ←→ Products

User:
  - name, email, password
  - address, phone
  - role (customer/admin)

Product:
  - name, price, stock
  - category, image
  - description, rating

Order:
  - items (products ordered)
  - total price (subtotal + tax + shipping)
  - status (pending → shipped → delivered)
  - payment details
  - shipping address
```

---

## 📊 API Overview

### Authentication (7 endpoints)
| Method | Endpoint | What it does |
|--------|----------|-------------|
| POST | /auth/register | Create new account |
| POST | /auth/login | Sign in |
| POST | /auth/logout | Sign out |
| GET | /auth/profile | View your profile |
| PUT | /auth/profile | Update profile info |
| POST | /auth/change-password | Change password |
| GET | /api/health | Test if server running |

### Products (8 endpoints)
| Method | Endpoint | What it does |
|--------|----------|-------------|
| GET | /products | Get all products (with filters) |
| GET | /products/:id | Get 1 product details |
| GET | /products/category/:cat | Get by category |
| GET | /products/search/:query | Search products |
| POST | /products | Create product (admin) |
| PUT | /products/:id | Update product (admin) |
| DELETE | /products/:id | Delete product (admin) |
| GET | /products/featured/all | Get top products |

### Orders (9 endpoints)
| Method | Endpoint | What it does |
|--------|----------|-------------|
| POST | /orders | Create new order |
| GET | /orders | Get your orders |
| GET | /orders/:id | Get order details |
| PUT | /orders/:id/status | Update status (admin) |
| POST | /orders/:id/payment | Record payment |
| PUT | /orders/:id/cancel | Cancel order |
| GET | /orders/admin/all | All orders (admin) |
| GET | /orders/admin/analytics | Sales stats (admin) |

---

## 🧪 Quick Test Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Get Products by Category
```bash
curl http://localhost:5000/api/products/category/plants
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items":[{"productId":"ID","quantity":2}],
    "shippingAddress":{"street":"123 St","city":"Gurgaon","state":"Haryana","pincode":"122018"},
    "payment":{"method":"razorpay"}
  }'
```

---

## 🔐 Security Checklist

- ✅ Passwords hashed with bcryptjs
- ✅ JWT tokens for authentication
- ✅ Admin-only endpoints protected
- ✅ Environment variables for secrets
- ✅ CORS enabled only for your frontend
- ✅ Input validation on all endpoints
- ✅ SQL injection protection (using MongoDB)
- ✅ HTTPS ready (for production)

---

## 🚀 Common Tasks

### Task: Add a Product
Use `POST /api/products` endpoint (admin only)

### Task: Get User's Orders
Use `GET /api/orders` with auth token

### Task: Update Order Status
Use `PUT /api/orders/:id/status` (admin only)

### Task: Search Products
Use `GET /api/products?search=monstera`

### Task: Filter by Price
Use `GET /api/products?minPrice=100&maxPrice=1000`

### Task: Get Featured Products
Use `GET /api/products/featured/all`

---

## 📍 Folder Structure for Your Project

```
flora-fusion/
├── backend/ ← All files go here
│   ├── server.js
│   ├── db.js
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   ├── package.json
│   ├── .env (create from .env.example)
│   └── node_modules/ (created by npm install)
│
└── frontend/ ← Your HTML/CSS/JS files
    ├── index.html
    ├── shop.html
    ├── cart.html
    ├── checkout.html
    ├── login.html
    ├── register.html
    ├── style.css
    └── js/
        ├── app.js
        ├── shop.js
        └── home.js
```

---

## 🆘 Troubleshooting

### "Module not found"
```bash
npm install
```

### "Port already in use"
Change `PORT` in `.env` to 5001, 5002, etc.

### "Cannot connect to MongoDB"
- Check MongoDB is running
- Verify `MONGODB_URI` in `.env`
- Try MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

### "CORS error in console"
Add your frontend URL to `CORS_ORIGIN` in `.env`:
```env
CORS_ORIGIN=http://localhost:3000
```

### "Token invalid" error
- Check token not expired (30 days)
- Check `JWT_SECRET` in `.env`
- Restart server after changing `.env`

---

## 📞 Need Help?

1. **Read:** `FLORA_FUSION_BACKEND_SETUP.md`
2. **Test:** `API_TESTING_GUIDE.md`
3. **Check:** Troubleshooting section above
4. **Search:** Google the exact error message

---

## 🎯 Next Steps After Setup

1. ✅ Get backend running
2. ✅ Test all API endpoints
3. ✅ Add sample products
4. ✅ Connect frontend
5. ✅ Test full flow (register → shop → checkout)
6. ✅ Add payment integration (Razorpay)
7. ✅ Deploy to cloud (Heroku, AWS, etc.)

---

## 📚 Important Links

- **Node.js:** https://nodejs.org/
- **Express:** https://expressjs.com/
- **MongoDB:** https://www.mongodb.com/
- **Mongoose:** https://mongoosejs.com/
- **JWT:** https://jwt.io/
- **Postman:** https://www.postman.com/

---

## 💡 Pro Tips

1. **Use Postman** for easier API testing
2. **Keep `.env` secret** - Don't commit to Git
3. **Test locally first** before deploying
4. **Add error handling** in production
5. **Use MongoDB Atlas** instead of local for scalability
6. **Enable HTTPS** in production
7. **Set up monitoring** for errors and performance

---

## 🎓 Learning Resources

- **Express.js Tutorial:** https://www.youtube.com/watch?v=L72fhGm1tfE
- **MongoDB Tutorial:** https://www.youtube.com/watch?v=ofme2o7d88w
- **REST API Best Practices:** https://restfulapi.net/
- **JWT Authentication:** https://tools.ietf.org/html/rfc7519

---

## ✨ Features Included

- ✅ User authentication (register, login, logout)
- ✅ JWT token-based security
- ✅ Password hashing (bcryptjs)
- ✅ Product catalog with categories
- ✅ Search & filtering
- ✅ Shopping cart management
- ✅ Order management
- ✅ Order status tracking
- ✅ Payment integration ready
- ✅ Admin dashboard ready
- ✅ Role-based access control
- ✅ Error handling
- ✅ CORS enabled
- ✅ Database validation
- ✅ Pagination support

---

## 🎉 You're All Set!

Everything you need is in this package. 

**Start with `README.md` and follow the setup guide.**

Happy Building! 🌿🚀

---

**Version:** 1.0  
**Last Updated:** April 2024  
**Status:** Production Ready