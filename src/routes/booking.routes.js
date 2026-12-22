const express = require('express');
const { body } = require('express-validator');
const {
  createBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
  getDashboardStats,
} = require('../controllers/booking.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { validateRequest } = require('../middleware/validate.middleware');

const router = express.Router();

router.post(
  '/',
  [
    body('customerName').notEmpty().withMessage('Customer name is required'),
    body('mobileNumber').notEmpty().withMessage('Mobile number is required'),
    body('emailAddress').isEmail().withMessage('Valid email address is required'),
    body('serviceId').notEmpty().withMessage('Service selection is required'),
    body('fullAddress').notEmpty().withMessage('Full address is required'),
    body('city').notEmpty().withMessage('City is required'),
    body('preferredDate').notEmpty().withMessage('Preferred date is required'),
    body('preferredTime').notEmpty().withMessage('Preferred time is required'),
    validateRequest,
  ],
  createBooking
);

router.get('/stats', protect, getDashboardStats);
router.get('/', protect, getAllBookings);
router.get('/:id', protect, getBookingById);
router.put('/:id', protect, authorize('superadmin', 'admin', 'editor'), updateBookingStatus);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteBooking);

module.exports = router;
