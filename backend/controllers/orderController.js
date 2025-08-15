const Order = require('../models/Order');

// Place a new order
const placeOrder = async (req, res) => {
  const { products, totalAmount, address } = req.body;

  try {
    const newOrder = new Order({
      userId: req.user.id,
      products,
      totalAmount,
      address
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all orders for logged-in user
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// (Optional) Admin: Get all orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'username email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { placeOrder, getUserOrders, getAllOrders };
