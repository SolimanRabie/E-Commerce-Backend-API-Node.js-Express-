const { createHash } = require('node:crypto');
// eslint-disable-next-line import/no-extraneous-dependencies, import/order
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const User = require('../models/userModel');

// ***Create Token Start***//
const createToken = (payload) =>
  jwt.sign({ userId: payload }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });

// ***Create Token End***//

//****** Signup start********/
// @ Route Get /api/v1/auth/signup
// @ Access Public
exports.signup = asyncHandler(async (req, res, next) => {
  // 1) Create User
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
  });
  console.log('user', user);
  // 2) Generate Token
  // => sign for create token

  // generate token
  const token = createToken(user._id);

  res.status(201).json({ data: user, token });
});
//****** Signup End********/

//****** login start********/
// @ Route Get /api/v1/auth/login
// @ Access Public
exports.login = asyncHandler(async (req, res, next) => {
  // 1) check if password and email in the body or not => (validation layer)
  // 2) check if user exist & check if password is correct
  // 3) generate token
  // 4) send response to the clinet side

  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return next(new ApiError('incorrect email or password', 401));
  }

  // generate token
  const token = createToken(user._id);

  res.status(200).json({ data: user, token });
});
//****** login End********/

//****** verify token to access protect data start check if user is login or not********/
// @ Route Get /api/v1/auth/login
// @ Access Public
exports.protect = asyncHandler(async (req, res, next) => {
  // 1) check if token exist ... if exist get it
  // 2) verify token (no change happens , expired token)
  // 3) check if user exist
  // 4) check if user change his password after token created
  // (1)
  console.log('header', req.headers);
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
    console.log(token);
  }

  if (!token) {
    return next(
      new ApiError(
        'you are not login ... please login to access this route',
        401,
      ),
    );
  }
  // (2)
  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY); //=> return {decoded => userId , expiration}
  console.log(decoded);
  // (3)
  const currentUser = await User.findById(decoded.userId);
  if (!currentUser) {
    return next(
      new ApiError(
        'the user that belong to that token does no longer exist',
        401,
      ),
    );
  }
  //(4)
  if (currentUser.passwordChangedAt) {
    const passwordChangedTimesTamp = parseInt(
      currentUser.passwordChangedAt.getTime() / 1000,
      10,
    ); // getTime() => convert date to timestamp in ms => /1000 to be sec
    console.log(passwordChangedTimesTamp, decoded.iat);
    if (passwordChangedTimesTamp > decoded.iat) {
      // password changed after token created (Error)
      return next(
        new ApiError(
          'user recently changed his password please login agian ',
          401,
        ),
      );
    }
  }

  req.user = currentUser;
  next();
});
//****** verify token to access protect data start********/

//******Access Allowed start********/
// @ permission only for spacific roles
// (...roles) => ['admin' , 'manger']
exports.allowedTo = (...roles) =>
  asyncHandler(async (req, res, next) => {
    // 1) access roles
    // 2) access registerd user => (req.user.role)
    if (!roles.includes(req.user.role)) {
      return next(new ApiError('you are not allowed to access this route'));
    }
    next();
  });
//******Access Allowed End********/

//******Forget password start********/
// @ Route Post /api/v1/auth/forgotPassword
// @ Access Public
exports.forgotPassword = asyncHandler(async (req, res, next) => {
  // 1) Get user by email
  // 2) If user exist , Generate encripted "Hashed" reset random 6 digits and save it in the DB
  // 3) Send the reset code via email

  // (1)
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return next(new ApiError('there is no user with this eamil ', 404));
  }
  // (2) -- toString -> to hash it by crypto
  const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
  const hashedResetCode = createHash('sha256').update(resetCode).digest('hex');
  console.log('resetCode', resetCode);
  console.log('hashedResetCode', hashedResetCode);
  // Save Hashed password reset code into DB
  user.passwordRestCode = hashedResetCode;
  // Add expiration time for password reset code (10 min)
  user.passwordRestExpires = Date.now() + 10 * 60 * 1000;
  user.passwordResetVerified = false;

  await user.save();
});
//******Forget password End********/
