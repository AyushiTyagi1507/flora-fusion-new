# 🌿 Flora Fusion Backend - Installation Checklist

## ✅ Complete Setup in 10 Minutes

### Step 1: Prepare Your Computer (2 minutes)

- [ ] Download & Install Node.js from https://nodejs.org/
- [ ] Open Terminal/Command Prompt and verify:
  ```bash
  node --version
  npm --version
  ```
  (Should show version numbers, not error)

- [ ] Download MongoDB (if using local):
  - Option A: Local - https://www.mongodb.com/try/download/community
  - Option B: Cloud (Recommended) - https://www.mongodb.com/cloud/atlas (free)

---

### Step 2: Download Files (1 minute)

- [ ] Download all files from this package
- [ ] Extract to a folder named: `flora-fusion-backend`

**Files you need:**
```
✓ server.js
✓ db.js
✓ User.js
✓ Product.js
✓ Order.js
✓ authRoutes.js
✓ productRoutes.js
✓ orderRoutes.js
✓ package.json
✓ .env.example
✓ .gitignore
```

---

### Step 3: Install Dependencies (3 minutes)

Open Terminal in your `flora-fusion-backend` folder and run:

```bash
npm install
```

Wait for all packages to download. You'll see:
```
added 350+ packages
```

---

### Step 4: Configure Environment (2 minutes)

1. Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```

2. Open `.env` file in a text editor

3. Fill in the values:
   ```env
   PORT=5000
   NODE_ENV=development
   
   # MongoDB Local
   MONGODB_URI=mongodb://localhost:27017/flora_fusion
   
   # OR MongoDB Atlas (if using cloud)
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/flora_fusion?retryWrites=true&w=majority
   
   # Create a random JWT secret (minimum 32 characters)
   JWT_SECRET=abc123def456ghi789jkl012mno345pqr678stu
   
   CORS_ORIGIN=http://localhost:3000
   ```

⚠️ **Important:** Never share `.env` file or commit to Git

---

### Step 5: Start MongoDB

**If using Local:**
```bash
mongod
```
(Keep this terminal open)

**If using Atlas Cloud:**
(Skip this - no local server needed)

---

### Step 6: Start Backend Server (1 minute)

In your backend folder:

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

✅ **Backend is running!**

---

### Step 7: Test Server (1 minute)

In a new terminal, run:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Flora Fusion API is running",
  "timestamp": "2024-04-27T10:30:00.000Z"
}
```

✅ **Everything works!**

---

## 📁 File-by-File Explanation

### Core Files

| File | Purpose | What to do |
|------|---------|-----------|
| `server.js` | Main Express server | Use as-is |
| `db.js` | MongoDB connection | Use as-is |
| `package.json` | Dependencies list | Use as-is |

### Database Models

| File | Purpose | What to do |
|------|---------|-----------|
| `User.js` | User data structure | Use as-is |
| `Product.js` | Product data structure | Use as-is |
| `Order.js` | Order data structure | Use as-is |

### API Routes

| File | Purpose | What to do |
|------|---------|-----------|
| `authRoutes.js` | Login/Register endpoints | Use as-is |
| `productRoutes.js` | Product endpoints | Use as-is |
| `orderRoutes.js` | Order endpoints | Use as-is |

### Configuration

| File | Purpose | What to do |
|------|---------|-----------|
| `.env.example` | Environment template | Copy → Rename to `.env` → Edit |
| `.gitignore` | Git ignore rules | Use as-is |

### Documentation

| File | Purpose | Read if |
|------|---------|---------|
| `README.md` | Complete overview | First time setup |
| `QUICK_REFERENCE.md` | Quick commands | Need quick answers |
| `FLORA_FUSION_BACKEND_SETUP.md` | Detailed guide | Got stuck |
| `API_TESTING_GUIDE.md` | How to test APIs | Want to test endpoints |
| `INSTALLATION_CHECKLIST.md` | This file | Following along |

---

## 🧪 Test Each Endpoint

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```
✅ Returns: `{"status":"OK"}`

### Test 2: Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```
✅ Returns: `token` (save this!)

### Test 3: Get Products
```bash
curl http://localhost:5000/api/products
```
✅ Returns: Products array (empty initially - that's OK)

### Test 4: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```
✅ Returns: `token` (same as register)

---

## 🔥 Common Issues & Quick Fixes

### Issue: "npm not found"
**Fix:** Install Node.js from https://nodejs.org/

### Issue: "Cannot find module"
**Fix:** 
```bash
npm install
```

### Issue: "Port 5000 already in use"
**Fix:** Change PORT in `.env`:
```env
PORT=5001
```

### Issue: "MongoDB connection failed"
**Fix:**
- Check MongoDB is running (`mongod` command)
- OR use MongoDB Atlas instead

### Issue: "Cannot POST /api/..."
**Fix:** Make sure server running with `npm run dev`

### Issue: "Module authRoutes not found"
**Fix:** Check all `.js` files are in same folder

---

## 📝 What to Do Next

1. ✅ Keep server running (`npm run dev`)
2. ✅ Add sample products using Postman
3. ✅ Test all endpoints from `API_TESTING_GUIDE.md`
4. ✅ Connect your frontend
5. ✅ Test complete flow (register → shop → checkout)

---

## 🎯 Success Criteria

You're ready when you can:
- [ ] Backend server starts without errors
- [ ] Health check returns OK
- [ ] Can register a new user
- [ ] Can login with that user
- [ ] Can get products list
- [ ] Can create an order

---

## 📞 Getting Help

1. **Read the guides:**
   - `FLORA_FUSION_BACKEND_SETUP.md` - Full setup guide
   - `API_TESTING_GUIDE.md` - API reference
   - `QUICK_REFERENCE.md` - Quick answers

2. **Check error message** - Very detailed error messages are provided

3. **Google the error** - Copy error message and search

4. **Check troubleshooting** in the setup guide

---

## 🚀 Ready to Deploy?

When you're ready to go live:

1. Use **MongoDB Atlas** (cloud)
2. Deploy to **Heroku**, **AWS**, **DigitalOcean**, or **Vercel**
3. Use **HTTPS** (SSL certificate)
4. Set production environment variables
5. Set up monitoring & logging

See setup guide for deployment section.

---

## 💡 Tips

- Keep `.env` SECRET - don't share
- Don't commit `node_modules` to Git
- Use Postman for easier API testing
- Read error messages carefully
- Google the error first
- Check if MongoDB is running
- Verify `.env` has all required values

---

## ✨ Complete File Checklist

### Must Have
- [ ] `server.js`
- [ ] `db.js`
- [ ] `User.js`
- [ ] `Product.js`
- [ ] `Order.js`
- [ ] `authRoutes.js`
- [ ] `productRoutes.js`
- [ ] `orderRoutes.js`
- [ ] `package.json`
- [ ] `.env` (created from .env.example)
- [ ] `.gitignore`

### Nice to Have
- [ ] `README.md`
- [ ] `QUICK_REFERENCE.md`
- [ ] `FLORA_FUSION_BACKEND_SETUP.md`
- [ ] `API_TESTING_GUIDE.md`
- [ ] `.env.example`

---

## 🎉 Congratulations!

You now have a complete, production-ready backend!

Next: Connect your frontend and start building! 🌿

---

**Need help?** Check the other guides included in this package.

**Happy coding!** 🚀