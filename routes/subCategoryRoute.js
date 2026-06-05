const express = require('express');
const authService = require('../services/authService');

const router = express.Router({ mergeParams: true });

//******** Import start *********/
const {
  createSubCategory,
  getSubCategories,
  getSubCategory,
  updateSubCategory,
  deleletedSubCategory,
  setCategoryIdToBody,
  createFilterObj,
} = require('../services/subCategoryService');

//******** Import End *********/

//*******validation middelware start*****//
const {
  createSubCategoryValidator,
  getsubCategoryValidator,
  updatesubCategoryValidator,
  deletesubCategoryValidator,
} = require('../utils/validators/subCategoryValidator');
//*******validation middelware End*****//

router
  .route('/')
  .post(
    authService.protect,
    authService.allowedTo('admin', 'manger'),
    setCategoryIdToBody,
    createSubCategoryValidator,
    createSubCategory,
  )
  .get(createFilterObj, getSubCategories);
router
  .route('/:id')
  .get(getsubCategoryValidator, getSubCategory)
  .put(
    authService.protect,
    authService.allowedTo('admin', 'manger'),
    updatesubCategoryValidator,
    updateSubCategory,
  )
  .delete(
    authService.protect,
    authService.allowedTo('admin'),
    deletesubCategoryValidator,
    deleletedSubCategory,
  );

module.exports = router;
