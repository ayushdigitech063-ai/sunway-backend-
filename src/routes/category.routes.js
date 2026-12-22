const express = require('express');
const { body } = require('express-validator');
const {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/category.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { validateRequest } = require('../middleware/validate.middleware');

const router = express.Router();

router.get('/', getAllCategories);
router.post(
  '/',
  protect,
  authorize('superadmin', 'admin'),
  [
    body('name').notEmpty().withMessage('Category name is required'),
    body('slug').notEmpty().withMessage('Category slug is required'),
    validateRequest,
  ],
  createCategory
);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateCategory);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteCategory);

module.exports = router;
