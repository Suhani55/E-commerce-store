const express = require('express');
const router = express.Router();
const {
  placeOrder,
  getUserOrders,
  getAllOrders
} = require('../controllers/orderController');

const protect = require('../middleware/authMiddleware');

// Authenticated routes
router.post('/', protect, placeOrder);
router.get('/my-orders', protect, getUserOrders);

// Admin-only (optional - not restricted here)
router.get('/', protect, getAllOrders);

module.exports = router;
