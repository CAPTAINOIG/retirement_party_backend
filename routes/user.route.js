const express = require('express');
const router = express.Router();
const {
  registerUser,
  getAllUsers,
  getUserByEmail,
  resendEmail
} = require('../controllers/user.controller');
const emailService = require('../services.js/email.service');

router.post('/register', registerUser);

router.get('/', getAllUsers);

router.get('/:email', getUserByEmail);

router.post('/resend-email', resendEmail);

module.exports = router;