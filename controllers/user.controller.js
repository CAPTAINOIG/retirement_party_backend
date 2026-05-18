const asyncHandler = require('../utils/asyncHandler');
const ResponseHandler = require('../utils/responseHandler');
const User = require('../models/user.model');
const emailService = require('../services.js/email.service');

const registerUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, company, title, phone } = req.body;
  console.log('Received registration data:', req.body);
  if (!firstName || !lastName || !email || !company || !title || !phone) {
    return ResponseHandler.badRequest(res, 'All fields are required', {
      required: ['firstName', 'lastName', 'email', 'company', 'title', 'phone']
    });
  }
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    return ResponseHandler.conflict(res, 'User with this email is already registered', {
      user: {
        fullName: existingUser.fullName,
        email: existingUser.email,
        registeredAt: existingUser.registeredAt
      }
    });
  }
  const newUser = new User({
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.toLowerCase().trim(),
    company: company.trim(),
    title: title.trim(),
    phone: phone.trim()
  });
  const savedUser = await newUser.save();
  const emailSent = await emailService.sendRetirementPartyConfirmation(savedUser);
  if (emailSent) {
    savedUser.emailSent = true;
    savedUser.emailSentAt = new Date();
    await savedUser.save();
  }
  const result = {
    id: savedUser._id,
    fullName: savedUser.fullName,
    email: savedUser.email,
    company: savedUser.company,
    title: savedUser.title,
    phone: savedUser.phone,
    registeredAt: savedUser.registeredAt,
    emailSent: savedUser.emailSent
  };
  ResponseHandler.created(res, result, 'Successfully registered for retirement party!');
});

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({})
    .select('-__v')
    .sort({ registeredAt: -1 });

  const result = {
    count: users.length,
    users: users.map(user => ({
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      company: user.company,
      phone: user.phone,
      title: user.title,
      registeredAt: user.registeredAt,
      emailSent: user.emailSent,
      emailSentAt: user.emailSentAt
    }))
  };

  ResponseHandler.success(res, result, 'Users retrieved successfully');
});

const getUserByEmail = asyncHandler(async (req, res) => {
  const { email } = req.params;
  const user = await User.findOne({ email: email.toLowerCase() })
    .select('-__v');
  if (!user) {
    return ResponseHandler.notFound(res, 'User not found');
  }
  const result = {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    company: user.company,
    phone: user.phone,
    title: user.title,
    registeredAt: user.registeredAt,
    emailSent: user.emailSent,
    emailSentAt: user.emailSentAt
  };
  ResponseHandler.success(res, result, 'User retrieved successfully');
});

const resendEmail = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return ResponseHandler.notFound(res, 'User not found');
  }
  // Send confirmation email using email service
  const emailSent = await emailService.sendRetirementPartyConfirmation(user);
  if (emailSent) {
    user.emailSent = true;
    user.emailSentAt = new Date();
    await user.save();
    ResponseHandler.success(res, { emailSentAt: user.emailSentAt }, 'Confirmation email resent successfully');
  } else {
    ResponseHandler.serverError(res, 'Failed to send confirmation email');
  }
});

module.exports = {
  registerUser,
  getAllUsers,
  getUserByEmail,
  resendEmail
};