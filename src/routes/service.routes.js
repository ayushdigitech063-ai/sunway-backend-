const express = require('express');
const { body } = require('express-validator');
const {
  getAllServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
  reorderServices,
} = require('../controllers/service.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const { validateRequest } = require('../middleware/validate.middleware');

const router = express.Router();

router.get('/', getAllServices);
router.get('/:slug', getServiceBySlug);

router.post(
  '/',
  protect,
  authorize('superadmin', 'admin'),
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('slug').notEmpty().withMessage('Slug is required'),
    body('shortDescription').notEmpty().withMessage('Short description is required'),
    body('detailedDescription').notEmpty().withMessage('Detailed description is required'),
    validateRequest,
  ],
  createService
);

router.put('/reorder', protect, authorize('superadmin', 'admin'), reorderServices);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateService);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteService);

module.exports = router;
