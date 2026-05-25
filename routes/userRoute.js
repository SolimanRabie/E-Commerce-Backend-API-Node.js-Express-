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
} = require('../services/userService');

//*******validation middelware start*****//
const {
  getUserValidator,
  createUsersValidator,
  updateUsersValidator,
  deleteUsersValidator,
  changeUserPasswordValidator,
} = require('../utils/validators/usersValidator');
//*******validation middelware start*****//

//******* Nested Route Start********/
// const subCategoriesRoute = require('./subCategoryRoute');
//******* Nested Route End********/

//******** Import End *********/

//********* Routes Start***********//
// router.use('/:categoryId/subcategories', subCategoriesRoute);

//**Routre '/' Start***/
router
  .route('/')
  .get(authService.protect, authService.allowedTo('admin'), getUsers) //** get getUsers */
  .post(
    authService.protect,
    authService.allowedTo('admin'),
    uploadUserImage,
    resizeImage,
    createUsersValidator,
    createUser,
  ); //** Create category */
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
  .get(
    authService.protect,
    authService.allowedTo('admin'),
    getUserValidator,
    getUser,
  ) //** get spicified User */
  .put(
    authService.protect,
    authService.allowedTo('admin'),
    uploadUserImage,
    resizeImage,
    updateUsersValidator,
    updateUser,
  ) //**Update User
  .delete(
    authService.protect,
    authService.allowedTo('admin'),
    deleteUsersValidator,
    deleteUser,
  ); //**Delete Brand
//**Route '/:id' End***/

//********* Routes end***********//

module.exports = router;
