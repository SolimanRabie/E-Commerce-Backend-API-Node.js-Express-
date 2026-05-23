const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
// eslint-disable-next-line import/no-extraneous-dependencies, import/order
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

exports.signup = asyncHandler(async (req, resizeBy, next) => {
  // 1) Create User
  const user = User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
  });
  // 2) Generate Token
  const token = jwt.sign;
});
