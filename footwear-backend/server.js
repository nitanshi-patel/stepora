
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get('/', (req, res) => {
  res.send('Welcome to STEPORA Backend API!');
});

// Product API Routes
app.use('/api/products', productRoutes);

// Start server after MongoDB connects
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
