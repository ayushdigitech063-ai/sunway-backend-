const express = require('express');
const { body } = require('express-validator');
const { getAllReviews, createReview, updateReview, deleteReview } = require('../controllers/review.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { validateRequest } = require('../middleware/validate.middleware');

const router = express.Router();

router.get('/', getAllReviews);
router.post(
  '/',
  protect,
  authorize('superadmin', 'admin'),
  [
    body('customerName').notEmpty().withMessage('Customer name is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('description').notEmpty().withMessage('Review description is required'),
    validateRequest,
  ],
  createReview
);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateReview);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteReview);

module.exports = router;
