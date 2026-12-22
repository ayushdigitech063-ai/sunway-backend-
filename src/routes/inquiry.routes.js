const express = require('express');
const { body } = require('express-validator');
const { createInquiry, getAllInquiries, updateInquiry, deleteInquiry } = require('../controllers/inquiry.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { validateRequest } = require('../middleware/validate.middleware');

const router = express.Router();

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').notEmpty().withMessage('Phone number is required'),
    body('message').notEmpty().withMessage('Message is required'),
    validateRequest,
  ],
  createInquiry
);

router.get('/', protect, getAllInquiries);
router.put('/:id', protect, updateInquiry);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteInquiry);

module.exports = router;
