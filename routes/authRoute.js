const express = require('express');

const router = express.Router();

//******** Import start *********/
const {
  signup,
  login,
  forgotPassword,
  verifyPassResetCode,
  resetPassword,
} = require('../services/authService');

//*******validation middelware start*****//
const {
  signupValidator,
  loginValidator,
} = require('../utils/validators/authValidator');
//*******validation middelware start*****//

//**Routre '/' Start***/
router.post('/signup', signupValidator, signup);
router.post('/login', loginValidator, login);
router.post('/forgotPassword', forgotPassword);
router.post('/verifyResetCode', verifyPassResetCode);
router.put('/resetPassword', resetPassword);
//**Routre '/' End***/

//**Route '/:id'  Start***/

// change password

// router
//   .route('/:id')
//   .get(getUserValidator, getUser) //** get spicified User */
//   .put(uploadUserImage, resizeImage, updateUsersValidator, updateUser) //**Update User
//   .delete(deleteUsersValidator, deleteUser); //**Delete Brand
//**Route '/:id' End***/

//********* Routes end***********//

module.exports = router;
