const { check } = require('express-validator');
const slugify = require('slugify');
const validatorMiddelware = require('../../middelWares/validatorMiddelware');
// user model
const User = require('../../models/userModel');

exports.getUserValidator = [
  check('id').isMongoId().withMessage('Invalid Users ID'),
  validatorMiddelware,
];

exports.signupValidator = [
  check('name')
    .notEmpty()
    .withMessage('Users name required')
    .isLength({ min: 3 })
    .withMessage('too short Users name')
    .custom((value, { req }) => {
      req.body.slug = slugify(value);
      return true;
    }),
  check('email')
    .notEmpty()
    .withMessage('email is required')
    .isEmail()
    .withMessage('invalid email address')
    .custom(async (val) => {
      if (await User.findOne({ email: val })) {
        throw new Error('Email already Exist');
      }
      return true;
    }),
  check('password')
    .notEmpty()
    .withMessage('password required')
    .isLength({ min: 6 })
    .withMessage('password must be at least 6 char')
    .custom((password, { req }) => {
      if (password !== req.body.passwordConfirm) {
        throw new Error(' password confirmation incorrect');
      }
      return true;
    }),
  check('passwordConfirm')
    .notEmpty()
    .withMessage('password confirmation required'),

  validatorMiddelware,
];

// login
exports.loginValidator = [
  check('email')
    .notEmpty()
    .withMessage('email is required')
    .isEmail()
    .withMessage('invalid email address'),
  check('password')
    .notEmpty()
    .withMessage('password required')
    .isLength({ min: 6 })
    .withMessage('password must be at least 6 char'),

  validatorMiddelware,
];
