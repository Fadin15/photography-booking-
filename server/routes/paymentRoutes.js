const express = require('express');

const router = express.Router();

const {
    verifyToken
} = require('../middleware/authMiddleware');

const {
    createOrder,
    verifyPayment
} = require('../controllers/paymentController');

console.log(createOrder);
console.log(verifyPayment);
console.log(verifyToken);

router.post(
    '/create-order',
    createOrder
);

router.post(
    '/verify-payment',
    verifyToken,
    verifyPayment
);

module.exports = router;