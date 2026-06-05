const express = require('express');
const authService = require('../services/authService');

const router = express.Router();

//******** Import start *********/
const {
  getUsers,
  createUser,
  getUser,
  updateUser,
  deleteUser,
  uploadUserImage,
  resizeImage,
  changeUserPassword,
  getLoggedUserData,
  updateLoggedUserPassword,
  updateLoggedUserData,
  deleteLoggedUserData,
} = require('../services/userService');

//*******validation middelware start*****//
const {
  getUserValidator,
  createUsersValidator,
  updateUsersValidator,
  deleteUsersValidator,
  changeUserPasswordValidator,
  updateLoggedUserDataValidator,
} = require('../utils/validators/usersValidator');
//*******validation middelware End*****//

// @ Apply Protect in all the blew routes
router.use(authService.protect);

// @ get user logged data ... "user can reach to it's own data"
router.get('/getMe', getLoggedUserData, getUser);

// @ Update user logged pasword ...
router.put('/updateMyPassword', updateLoggedUserPassword);
// @ Update user logged Data ...
router.put('/updateMe', updateLoggedUserDataValidator, updateLoggedUserData);
// @ Delete user logged Data ...
router.delete('/deleteMe', deleteLoggedUserData);

// @ Apply auth in all the blew routes
router.use(authService.allowedTo('admin', 'manger'));

//******** Import End *********/

//********* Routes Start***********//
//**Routre '/' Start***/
router
  .route('/')
  .get(getUsers) //** get getUsers */
  .post(uploadUserImage, resizeImage, createUsersValidator, createUser);
//**Routre '/' End***/

//**Route '/:id'  Start***/

// change password
router.put(
  '/changePassword/:id',
  changeUserPasswordValidator,
  changeUserPassword,
);
router
  .route('/:id')
  .get(getUserValidator, getUser) //** get spicified User */
  .put(uploadUserImage, resizeImage, updateUsersValidator, updateUser) //**Update User
  .delete(deleteUsersValidator, deleteUser);
//**Route '/:id' End***/

//********* Routes end***********//

module.exports = router;
