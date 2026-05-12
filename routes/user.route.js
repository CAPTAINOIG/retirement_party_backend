const express = require('express');
const router = express.Router();
const {
  registerUser,
  getAllUsers,
  getUserByEmail,
  resendEmail
} = require('../controllers/user.controller');
const emailService = require('../services.js/email.service');

// @route   POST /api/users/register
// @desc    Register user for retirement party
// @access  Public
router.post('/register', registerUser);

// @route   GET /api/users
// @desc    Get all registered users (admin)
// @access  Public (should be protected in production)
router.get('/', getAllUsers);

// @route   GET /api/users/test-email
// @desc    Test email connection
// @access  Public
router.get('/test-email', async (req, res) => {
  try {
    console.log('🧪 Testing email connection...');
    const isConnected = await emailService.testConnection();
    
    if (isConnected) {
      res.json({
        success: true,
        message: 'Email service is working correctly',
        config: {
          service: process.env.EMAIL_SERVICE,
          user: process.env.EMAIL_USER,
          passConfigured: !!process.env.EMAIL_PASS
        }
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Email service connection failed'
      });
    }
  } catch (error) {
    console.error('❌ Email test error:', error);
    res.status(500).json({
      success: false,
      message: 'Email test failed',
      error: error.message
    });
  }
});

// @route   GET /api/users/:email
// @desc    Get user by email
// @access  Public
router.get('/:email', getUserByEmail);

// @route   POST /api/users/resend-email
// @desc    Resend confirmation email
// @access  Public
router.post('/resend-email', resendEmail);

module.exports = router;