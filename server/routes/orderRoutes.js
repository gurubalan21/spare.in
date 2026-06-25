const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Mock create order
router.post('/', async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;
    
    if (orderItems && orderItems.length === 0) {
      res.status(400).json({ message: 'No order items' });
      return;
    }

    const order = new Order({
      orderItems,
      // user: req.user._id, // Add back when auth is connected
      user: '60d5ecb8b392d700153f3a00', // mock user ID
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);

  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
