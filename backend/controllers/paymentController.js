
const crypto = require('crypto');
const mongoose = require('mongoose');
const razorpay = require('../config/razorpay');
const Order = require('../models/Order');
const PRODUCTS = require('../config/products');

const SHIPPING_FEE = 0;

exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: 'Your cart is empty.'
      });
    }

    const requiredAddressFields = [
      'fullName', 'phone', 'address',
      'city', 'state', 'pincode'
    ];

    for (const field of requiredAddressFields) {
      if (!shippingAddress?.[field]?.toString().trim()) {
        return res.status(400).json({
          message: `Please provide ${field}.`
        });
      }
    }

    if (!/^[6-9]\d{9}$/.test(shippingAddress.phone)) {
      return res.status(400).json({
        message: 'Enter a valid 10-digit Indian mobile number.'
      });
    }

    if (!/^\d{6}$/.test(shippingAddress.pincode)) {
      return res.status(400).json({
        message: 'Enter a valid 6-digit PIN code.'
      });
    }

    const seen = new Set();
    const orderItems = [];
    let subtotal = 0;

    for (const item of items) {
      const productId = String(item.productId);
      const quantity = Number(item.quantity);
      const product = PRODUCTS[productId];

      if (!product || seen.has(productId)) {
        return res.status(400).json({
          message: 'Invalid or duplicate product.'
        });
      }

      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 10
      ) {
        return res.status(400).json({
          message: 'Product quantity must be between 1 and 10.'
        });
      }

      seen.add(productId);

      const lineTotal = product.price * quantity;
      subtotal += lineTotal;

      orderItems.push({
        productId,
        name: product.name,
        brand: product.brand,
        image: product.image,
        price: product.price,
        quantity,
        lineTotal
      });
    }

    const total = subtotal + SHIPPING_FEE;
    const amountInPaise = total * 100;

    if (!Number.isSafeInteger(amountInPaise) || amountInPaise <= 0) {
      return res.status(400).json({
        message: 'Invalid payment amount.'
      });
    }

    // Create order on Razorpay server.
    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `vybe_${Date.now()}`,
      notes: {
        userId: req.user.id
      }
    });

    // Save pending order in MongoDB.
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      subtotal,
      shippingFee: SHIPPING_FEE,
      total,
      currency: 'INR',
      status: 'PENDING',
      paymentStatus: 'PENDING',
      razorpayOrderId: razorpayOrder.id
    });

    return res.status(201).json({
      message: 'Payment order created.',
      orderId: order._id,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });

  } catch (error) {
    console.error('Create order error:', error);

    return res.status(500).json({
      message: 'Unable to create payment order.'
    });
  }
};


exports.verifyPayment = async (req, res) => {
  try {
    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (
      !orderId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        message: 'Payment verification details are missing.'
      });
    }

    if (!mongoose.isValidObjectId(orderId)) {
      return res.status(400).json({
        message: 'Invalid order ID.'
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      user: req.user.id
    });

    if (!order) {
      return res.status(404).json({
        message: 'Order not found.'
      });
    }

    if (order.razorpayOrderId !== razorpay_order_id) {
      return res.status(400).json({
        message: 'Razorpay order does not match.'
      });
    }

    // HMAC SHA256 signature verification.
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${order.razorpayOrderId}|${razorpay_payment_id}`)
      .digest('hex');

    const received = Buffer.from(razorpay_signature, 'hex');
    const expected = Buffer.from(expectedSignature, 'hex');

    if (
      received.length !== expected.length ||
      !crypto.timingSafeEqual(received, expected)
    ) {
      return res.status(400).json({
        message: 'Payment signature verification failed.'
      });
    }

    // Idempotency: don't process an already paid order again.
    if (order.status === 'PAID') {
      if (order.razorpayPaymentId !== razorpay_payment_id) {
        return res.status(409).json({
          message: 'This order has already been paid.'
        });
      }

      return res.json({
        message: 'Payment already verified.',
        order
      });
    }

    // Verify payment directly with Razorpay.
    const payment = await razorpay.payments.fetch(
      razorpay_payment_id
    );

    if (
      payment.order_id !== order.razorpayOrderId ||
      payment.amount !== order.total * 100 ||
      payment.currency !== order.currency
    ) {
      return res.status(400).json({
        message: 'Payment details do not match the order.'
      });
    }

    let finalPayment = payment;

    // Capture an authorized payment if auto-capture
    // has not already captured it.
    if (payment.status === 'authorized') {
      finalPayment = await razorpay.payments.capture(
        razorpay_payment_id,
        order.total * 100,
        order.currency
      );
    }

    if (finalPayment.status !== 'captured') {
      return res.status(409).json({
        message: 'Payment is not captured yet. Please check again.'
      });
    }

    order.status = 'PAID';
    order.paymentStatus = 'CAPTURED';
    order.razorpayPaymentId = razorpay_payment_id;

    // Store the actual payment method returned by Razorpay.
    order.paymentMethod = finalPayment.method || 'Razorpay';

    await order.save();

    return res.json({
      message: 'Payment verified successfully.',
      order
    });

  } catch (error) {
    console.error('Payment verification error:', error);

    return res.status(500).json({
      message: 'Payment verification failed. Please contact support if money was deducted.'
    });
  }
};


exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({
      message: 'Unable to fetch orders.'
    });
  }
};


exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!order) {
      return res.status(404).json({
        message: 'Order not found.'
      });
    }

    return res.json({ order });
  } catch (error) {
    return res.status(500).json({
      message: 'Unable to fetch order details.'
    });
  }
};


// Razorpay webhook verification.
exports.webhook = async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers['x-razorpay-signature'];

    if (!secret || !signature || !Buffer.isBuffer(req.body)) {
      return res.status(400).send('Invalid webhook configuration.');
    }

    const expected = crypto
      .createHmac('sha256', secret)
      .update(req.body)
      .digest('hex');

    const receivedBuffer = Buffer.from(signature, 'hex');
    const expectedBuffer = Buffer.from(expected, 'hex');

    if (
      receivedBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(receivedBuffer, expectedBuffer)
    ) {
      return res.status(400).send('Invalid webhook signature.');
    }

    const event = JSON.parse(req.body.toString('utf8'));

    if (
      event.event === 'payment.captured' ||
      event.event === 'payment.failed'
    ) {
      const payment = event.payload?.payment?.entity;

      if (payment?.order_id) {
        const order = await Order.findOne({
          razorpayOrderId: payment.order_id
        });

        if (order) {
          if (
            event.event === 'payment.captured' &&
            payment.amount === order.total * 100 &&
            payment.currency === order.currency
          ) {
            order.status = 'PAID';
            order.paymentStatus = 'CAPTURED';
            order.razorpayPaymentId = payment.id;
            await order.save();
          } else if (
            event.event === 'payment.failed' &&
            order.status !== 'PAID'
          ) {
            order.status = 'FAILED';
            order.paymentStatus = 'FAILED';
            await order.save();
          }
        }
      }
    }

    return res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return res.status(400).send('Webhook processing failed.');
  }
};
