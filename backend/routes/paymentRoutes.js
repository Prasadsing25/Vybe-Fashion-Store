
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const paymentController = require('../controllers/paymentController');

router.post('/create-order', authMiddleware, paymentController.createOrder);

router.post('/verify', authMiddleware, paymentController.verifyPayment);

router.get('/my-orders', authMiddleware, paymentController.getMyOrders);

router.get('/:id', authMiddleware, paymentController.getOrderById);

module.exports = router;
