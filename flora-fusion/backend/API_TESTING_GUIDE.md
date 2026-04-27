# 🌿 Flora Fusion - API Testing Guide

Complete examples for testing all API endpoints using curl commands or Postman.

---

## 📋 Table of Contents
1. [Authentication APIs](#authentication-apis)
2. [Product APIs](#product-apis)
3. [Order APIs](#order-apis)
4. [Response Examples](#response-examples)
5. [Common Error Codes](#common-error-codes)

---

## 🔐 Authentication APIs

### 1. Register New User

**Endpoint:** `POST /api/auth/register`

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "+91 98765 43210"
  }'
```

**Expected Response:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 98765 43210"
  }
}
```

---

### 2. Login User

**Endpoint:** `POST /api/auth/login`

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 98765 43210",
    "role": "customer"
  }
}
```

---

### 3. Get User Profile

**Endpoint:** `GET /api/auth/profile`

**Using curl:**
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Required Header:**
- `Authorization: Bearer {token}` (from login/register response)

---

### 4. Update User Profile

**Endpoint:** `PUT /api/auth/profile`

**Using curl:**
```bash
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "John Smith",
    "phone": "+91 99999 99999",
    "address": {
      "street": "123 Main St",
      "city": "Gurugram",
      "state": "Haryana",
      "pincode": "122018",
      "landmark": "Near Park"
    }
  }'
```

---

### 5. Change Password

**Endpoint:** `POST /api/auth/change-password`

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/auth/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "oldPassword": "password123",
    "newPassword": "newpassword456"
  }'
```

---

## 🛍️ Product APIs

### 1. Get All Products

**Endpoint:** `GET /api/products`

**Using curl:**
```bash
# Get all products
curl http://localhost:5000/api/products

# With filters
curl "http://localhost:5000/api/products?category=plants&minPrice=100&maxPrice=1000&page=1&limit=12"

# With search and sort
curl "http://localhost:5000/api/products?search=monstera&sort=price-asc"
```

**Query Parameters:**
- `category`: 'plants', 'pots', 'accessories'
- `minPrice`: minimum price (integer)
- `maxPrice`: maximum price (integer)
- `search`: search term (string)
- `sort`: 'price-asc', 'price-desc', 'name-asc', 'rating'
- `page`: page number (default: 1)
- `limit`: items per page (default: 12)

---

### 2. Get Single Product

**Endpoint:** `GET /api/products/:id`

**Using curl:**
```bash
curl http://localhost:5000/api/products/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Monstera Deliciosa",
    "category": "plants",
    "price": 899,
    "stock": 15,
    "description": "The iconic split-leaf philodendron...",
    "image": "https://...",
    "rating": 4.5,
    "reviews": 23
  }
}
```

---

### 3. Search Products by Category

**Endpoint:** `GET /api/products/category/:category`

**Using curl:**
```bash
curl http://localhost:5000/api/products/category/plants
curl http://localhost:5000/api/products/category/pots
curl http://localhost:5000/api/products/category/accessories
```

---

### 4. Get Featured Products

**Endpoint:** `GET /api/products/featured/all`

**Using curl:**
```bash
curl http://localhost:5000/api/products/featured/all?limit=8
```

---

### 5. Search Products (Admin)

**Endpoint:** `GET /api/products/search/:query`

**Using curl:**
```bash
curl http://localhost:5000/api/products/search/monstera
```

---

### 6. Create Product (Admin Only)

**Endpoint:** `POST /api/products`

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "name": "Snake Plant",
    "category": "plants",
    "price": 349,
    "stock": 30,
    "description": "Nearly indestructible plant",
    "image": "https://..."
  }'
```

---

### 7. Update Product (Admin Only)

**Endpoint:** `PUT /api/products/:id`

**Using curl:**
```bash
curl -X PUT http://localhost:5000/api/products/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "price": 399,
    "stock": 25
  }'
```

---

### 8. Delete Product (Admin Only)

**Endpoint:** `DELETE /api/products/:id`

**Using curl:**
```bash
curl -X DELETE http://localhost:5000/api/products/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## 📦 Order APIs

### 1. Create Order

**Endpoint:** `POST /api/orders`

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "items": [
      {
        "productId": "507f1f77bcf86cd799439011",
        "quantity": 2
      },
      {
        "productId": "507f1f77bcf86cd799439012",
        "quantity": 1
      }
    ],
    "shippingAddress": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "+91 98765 43210",
      "street": "123 Main St",
      "city": "Gurugram",
      "state": "Haryana",
      "pincode": "122018",
      "landmark": "Near Park"
    },
    "payment": {
      "method": "razorpay"
    }
  }'
```

---

### 2. Get User's Orders

**Endpoint:** `GET /api/orders`

**Using curl:**
```bash
# Get all orders
curl http://localhost:5000/api/orders \
  -H "Authorization: Bearer YOUR_TOKEN"

# Filter by status
curl "http://localhost:5000/api/orders?status=pending&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 3. Get Order Details

**Endpoint:** `GET /api/orders/:id`

**Using curl:**
```bash
curl http://localhost:5000/api/orders/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 4. Update Order Status (Admin Only)

**Endpoint:** `PUT /api/orders/:id/status`

**Using curl:**
```bash
curl -X PUT http://localhost:5000/api/orders/507f1f77bcf86cd799439011/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{
    "status": "shipped",
    "trackingNumber": "TRACK123456"
  }'
```

**Valid Status Values:**
- `pending` - Order created but not processed
- `confirmed` - Order confirmed, payment received
- `shipped` - Order on the way
- `delivered` - Order delivered
- `cancelled` - Order cancelled

---

### 5. Record Payment

**Endpoint:** `POST /api/orders/:id/payment`

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/orders/507f1f77bcf86cd799439011/payment \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "transactionId": "RAZ123456789"
  }'
```

---

### 6. Cancel Order

**Endpoint:** `PUT /api/orders/:id/cancel`

**Using curl:**
```bash
curl -X PUT http://localhost:5000/api/orders/507f1f77bcf86cd799439011/cancel \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 7. Get All Orders (Admin Only)

**Endpoint:** `GET /api/orders/admin/all`

**Using curl:**
```bash
curl "http://localhost:5000/api/orders/admin/all?status=pending&page=1&limit=20" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

### 8. Get Sales Analytics (Admin Only)

**Endpoint:** `GET /api/orders/admin/analytics`

**Using curl:**
```bash
# Last 30 days
curl "http://localhost:5000/api/orders/admin/analytics?days=30" \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Last 7 days
curl "http://localhost:5000/api/orders/admin/analytics?days=7" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## 📄 Response Examples

### Success Response (Product)
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Monstera Deliciosa",
    "category": "plants",
    "price": 899,
    "stock": 15,
    "createdAt": "2024-04-27T10:30:00.000Z",
    "updatedAt": "2024-04-27T10:30:00.000Z"
  }
}
```

### Success Response (List)
```json
{
  "success": true,
  "data": [
    { ... },
    { ... }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 24,
    "pages": 2
  }
}
```

---

## ⚠️ Common Error Codes

| Code | Message | Solution |
|------|---------|----------|
| 400 | Bad Request | Check request format and required fields |
| 401 | Unauthorized | Token missing or invalid - Login again |
| 403 | Forbidden | Access denied - Not enough permissions |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Contact support |

### Example Error Response
```json
{
  "error": "Email already registered"
}
```

---

## 🧪 Using Postman

1. **Create a new collection** called "Flora Fusion API"
2. **Create environment variables:**
   - `baseUrl`: `http://localhost:5000/api`
   - `token`: (set after login)

3. **Use variables in requests:**
   - URL: `{{baseUrl}}/products`
   - Auth Header: `Authorization: Bearer {{token}}`

4. **Save auth token from login response:**
   - Response: Click `Tests` tab
   - Add: `pm.environment.set("token", pm.response.json().token)`

---

## 📝 Tips for Testing

1. **Test without token first** (public endpoints)
2. **Register a test account** to get a token
3. **Save token** for subsequent requests
4. **Create test products** before creating orders
5. **Use same data** as in frontend to ensure compatibility

---

Good luck testing! 🚀