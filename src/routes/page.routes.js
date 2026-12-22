const express = require('express');
const { getAllPages, getPageBySlug, upsertPage, deletePage } = require('../controllers/page.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', getAllPages);
router.get('/:slug', getPageBySlug);
router.post('/', protect, authorize('superadmin', 'admin'), upsertPage);
router.delete('/:slug', protect, authorize('superadmin', 'admin'), deletePage);

module.exports = router;
