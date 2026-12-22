const express = require('express');
const { getHomeContent, updateHomeContent } = require('../controllers/home.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', getHomeContent);
router.put('/', protect, authorize('superadmin', 'admin'), updateHomeContent);

module.exports = router;
