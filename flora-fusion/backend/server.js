require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROOT ROUTE
app.get('/', (req, res) => {
  res.send("Flora Fusion Backend Running 🚀");
});

// ROUTES
app.use('/api/products', require('./productRoutes'));

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log("MongoDB Connected");

  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
});