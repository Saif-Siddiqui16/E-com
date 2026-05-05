const express = require('express');
const router = express.Router();
const { createPreference, receiveWebhook } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/create_preference', protect, createPreference);
router.post('/webhook', receiveWebhook); // Note: Webhook is usually public

module.exports = router;
