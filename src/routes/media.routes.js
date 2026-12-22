const express = require('express');
const { uploadMedia, getAllMedia, deleteMedia } = require('../controllers/media.controller');
const { protect, authorize } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

router.get('/', protect, getAllMedia);
router.post('/upload', protect, authorize('superadmin', 'admin'), upload.single('image'), uploadMedia);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteMedia);

module.exports = router;
