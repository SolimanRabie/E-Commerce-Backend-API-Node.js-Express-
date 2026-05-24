const express = require('express');

const router = express.Router();

//******** Import start *********/
const { signup } = require('../services/authService');

//*******validation middelware start*****//
const { signupValidator } = require('../utils/validators/authValidator');
//*******validation middelware start*****//

//**Routre '/' Start***/
router.route('/signup').post(signupValidator, signup); //** Create category */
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
