require('dotenv').config();
const express = require('express');
const connectDB = require('./connection/mongoose.connection');
const userRoutes = require('./routes/user.route');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware (if needed for frontend)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  next();
});

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Retirement Party Backend API',
    status: 'Server is running successfully!',
    timestamp: new Date().toISOString(),
    endpoints: {
      register: 'POST /api/users/register',
      getAllUsers: 'GET /api/users',
      getUserByEmail: 'GET /api/users/:email',
      resendEmail: 'POST /api/users/resend-email',
      testEmail: 'GET /api/users/test-email'
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', uptime: process.uptime() });
});

// API Routes
app.use('/api/users', userRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.originalUrl 
  });
});

app.listen(PORT, () => {
  console.log(`🎉 Retirement Party Backend server is running on port ${PORT}`);
});

module.exports = app;