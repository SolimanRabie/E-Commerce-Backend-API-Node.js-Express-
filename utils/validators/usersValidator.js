const { check, body } = require('express-validator');
const bcrypt = require('bcryptjs');
const slugify = require('slugify');
const validatorMiddelware = require('../../middelWares/validatorMiddelware');
// user model
const User = require('../../models/userModel');

exports.getUserValidator = [
  check('id').isMongoId().withMessage('Invalid Users ID'),
  validatorMiddelware,
];

exports.createUsersValidator = [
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
  check('profileImg').optional(),
  check('role').optional(),
  check('phone')
    .optional()
    .isMobilePhone(['ar-EG', 'ar-SA'])
    .withMessage('invalid phone number only accept EGY and KSA phone numbers'),

  validatorMiddelware,
];

exports.updateUsersValidator = [
  check('id').isMongoId().withMessage('Invalid Users ID'),
  body('name').custom((value, { req }) => {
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
  check('profileImg').optional(),
  check('role').optional(),
  check('phone')
    .optional()
    .isMobilePhone(['ar-EG', 'ar-SA'])
    .withMessage('invalid phone number only accept EGY and KSA phone numbers'),
  validatorMiddelware,
];

exports.changeUserPasswordValidator = [
  check('id').isMongoId().withMessage('Invalid Users ID'),
  check('currentPassword')
    .notEmpty()
    .withMessage('enter your password correctly'),
  check('passwordConfirm')
    .notEmpty()
    .withMessage('enter your password confirm'),
  check('password')
    .notEmpty()
    .withMessage('you must enter new password')
    .custom(async (password, { req }) => {
      // 1) check current password
      const user = await User.findById(req.params.id);
      if (!user) {
        throw new Error("can't find this user ");
      }
      const isCorrectPassword = await bcrypt.compare(
        req.body.currentPassword,
        user.password,
      );
      if (!isCorrectPassword) {
        throw new Error('incorrect current password');
      }
      // 2) Verify password confirm
      if (req.body.passwordConfirm !== password) {
        throw new Error('Password confirmation incorrect');
      }
      return true;
    }),
  validatorMiddelware,
];

exports.deleteUsersValidator = [
  check('id').isMongoId().withMessage('Invalid Users Message'),
  validatorMiddelware,
];

exports.updateLoggedUserDataValidator = [
  body('name').custom((value, { req }) => {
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
  // check('profileImg').optional(),
  check('phone')
    .optional()
    .isMobilePhone(['ar-EG', 'ar-SA'])
    .withMessage('invalid phone number only accept EGY and KSA phone numbers'),
  validatorMiddelware,
];
