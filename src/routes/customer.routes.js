const express = require('express');
const { getAllCustomers, getCustomerById } = require('../controllers/customer.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', protect, getAllCustomers);
router.get('/:id', protect, getCustomerById);

module.exports = router;
