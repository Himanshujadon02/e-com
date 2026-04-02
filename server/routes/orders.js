const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, totalAmount, paymentId } = req.body;
    const order = await Order.create({
      user: req.user._id, items, shippingAddress, totalAmount,
      paymentId, paymentStatus: paymentId ? 'paid' : 'pending'
    });
    res.status(201).json(order);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/my', protect, async (req, res) => {
  try { res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/', protect, adminOnly, async (req, res) => {
  try { res.json(await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 })); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  try { res.json(await Order.findByIdAndUpdate(req.params.id, { orderStatus: req.body.orderStatus }, { new: true })); }
  catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;