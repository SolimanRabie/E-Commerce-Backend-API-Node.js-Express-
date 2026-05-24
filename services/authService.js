// eslint-disable-next-line import/no-extraneous-dependencies, import/order
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const User = require('../models/userModel');

//****** Signup start********/
// @ Route Get /api/v1/auth/signup
// @ Access Public
exports.signup = asyncHandler(async (req, resizeBy, next) => {
  // 1) Create User
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
  });
  console.log('user', user);
  // 2) Generate Token
  // => sign for create token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });

  resizeBy.status(201).json({ data: user, token });
});
