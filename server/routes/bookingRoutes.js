const express = require('express');
const router = express.Router();
const {
    createBooking,
    getBookings,
    updateBookingStatus,
    checkAvailability
} = require('../controllers/bookingController');

const { verifyToken, verifyRole } = require('../middleware/authMiddleware');

// Client creates booking
router.post('/', verifyToken, verifyRole(['client']), createBooking);

// Get bookings (Client/Photographer)
router.get('/', verifyToken, verifyRole(['client', 'photographer']), getBookings);

// Update status (Photographer accept/reject, Client cancel)
router.put('/:id', verifyToken, verifyRole(['client', 'photographer']), updateBookingStatus);

router.post(
    '/check-availability',
    verifyToken,
    checkAvailability,
);

module.exports = router;
