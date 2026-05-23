const express = require('express');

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
  .get(getUsers) //** get getUsers */
  .post(uploadUserImage, resizeImage, createUsersValidator, createUser); //** Create category */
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
  .delete(deleteUsersValidator, deleteUser); //**Delete Brand
//**Route '/:id' End***/

//********* Routes end***********//

module.exports = router;
