//****** imports start********* */
const asyncHandler = require('express-async-handler');
const sharp = require('sharp');
const bcrypt = require('bcryptjs');
// eslint-disable-next-line import/no-unresolved
const { v4: uuidv4 } = require('uuid');
const ApiError = require('../utils/apiError');

const Factory = require('./handlerFactory');
const { uploadSingleImage } = require('../middelWares/uploadImageMiddelware');
const createToken = require('../utils/createToken');
const User = require('../models/userModel');
//****** imports End********* */

//****** Multer Uploades Start *********/
exports.uploadUserImage = uploadSingleImage('profileImg');
//****** Multer Uploades End *********/

//***** Sharp Middelware for resizing Start******/
exports.resizeImage = asyncHandler(async (req, res, next) => {
  const fileName = `User-${uuidv4()}-${Date.now()}.jpeg`;
  if (req.file) {
    await sharp(req.file.buffer)
      .resize(400, 400)
      .toFormat('jpeg')
      .jpeg({ quality: 90 })
      .toFile(`uploads/Users/${fileName}`);

    // Save Image in DB
    req.body.profileImg = fileName;
  }
  next();
});
//***** Sharp Middelware for resizing End******/

//****** Get Users start********/
// @ Route Get /api/v1/users
// @ Access private/Admin
exports.getUsers = Factory.getAll(User);
//****** Get Users End********/

//****** Get Spicified User Start*******/
// @ Route Get /api/v1/users/:id
// @ Access private/Admin
exports.getUser = Factory.getOne(User);
//****** Get Spicified User End*******/

//******* Create User start*********/
// @ Route Post /api/v1/users
// @ Access Private/Admin
exports.createUser = Factory.createOne(User);
//******* Create User End*********/

//******* Update User Start*******/
// @ Route Put /api/v1/users/:id
// @ Access Private/Admin
exports.updateUser = asyncHandler(async (req, res, next) => {
  const document = await User.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      slug: req.body.slug,
      phone: req.body.phone,
      email: req.body.email,
      profileImg: req.body.profileImg,
      role: req.body.role,
    },
    {
      new: true,
    },
  );

  if (!document) {
    return next(
      new ApiError(`cat'n find this brand of id : ${req.params.id}`, 404),
    );
  }
  res.status(200).json({ data: document });
});
//******* Update User End*******/

//******* Update User Password Start*******/
// @ Route Put /api/v1/users/:id
// @ Access public
exports.changeUserPassword = asyncHandler(async (req, res, next) => {
  const document = await User.findByIdAndUpdate(
    req.params.id,
    {
      password: await bcrypt.hash(req.body.password, 12),
      passwordChangedAt: Date.now(),
    },
    {
      new: true,
    },
  );

  if (!document) {
    return next(
      new ApiError(`cat'n find this brand of id : ${req.params.id}`, 404),
    );
  }
  res.status(200).json({ data: document });
});
//******* Update User Password End*******/

//******* Delete User Start*******/
// @ Route post /api/v1/users/:id
// @ Access Private/Admin
exports.deleteUser = Factory.deleteOne(User);
//******* Delete Brand End*******/

//****** Get Logged Data Start*******/
// @ Route Get /api/v1/users/getMe
// @ Access private/protected user
exports.getLoggedUserData = asyncHandler(async (req, res, next) => {
  req.params.id = req.user._id;
  next();
});
//****** Get Logged Data Start*******/

//****** Update User Logged Password  Start*******/
// @ Route Put /api/v1/users/updateMyPassword
// @ Access private/protected user
exports.updateLoggedUserPassword = asyncHandler(async (req, res, next) => {
  // 1) update user Password based on user payload (req.user._id)
  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      password: await bcrypt.hash(req.body.password, 12),
      passwordChangedAt: Date.now(),
    },
    { new: true },
  );

  // 2) Generate Token
  const token = createToken(user._id);
  res.status(200).json({ data: user, token });
});
//****** Update User Logged Password  End*******/

//****** Update User Logged Data .. without (password , role)  Start*******/
// @ Route Put /api/v1/users/updateMyData
// @ Access private/protected user
exports.updateLoggedUserData = asyncHandler(async (req, res, next) => {
  const updatedUser = await User.findByIdAndUpdate(
    req.user._id,
    { name: req.body.name, email: req.body.email, phone: req.body.phone },
    { new: true },
  );

  res.status(200).json({ data: updatedUser });
});
//****** Update User Logged Data End*******/

//****** DeActivate Logged User Start*******/
// @ Route Delete /api/v1/users/deleteMe
// @ Access private/protected user
exports.deleteLoggedUserData = asyncHandler(async (req, res, next) => {
  await User.findByIdAndUpdate(req.user._id, { active: false });

  res.status(204).json({ status: 'success' });
});
//****** DeActivate Logged User End *******/
