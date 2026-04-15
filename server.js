const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
require('dotenv').config();

// ✅ MIDDLEWARE FIRST
app.use(express.json());
app.use(cors());

// ✅ DB CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ ROUTES
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// ✅ PROTECTED ROUTE
const verifyToken = require('./middleware/authMiddleware');

app.get('/api/user', verifyToken, (req, res) => {
  res.send("Welcome User");
});

// ✅ TEST ROUTE
app.get('/', (req, res) => {
  res.send("API running");
});

app.listen(5000, () => console.log("Server started on port 5000"));