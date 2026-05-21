const pool = require('../db');

// Create a booking request (Client)
const createBooking = async (req, res) => {

    const {

        offering_id,

        date,

        session,

        location,

        payment_id

    } = req.body;

    const client_id = req.user.id;

    try {

        // check existing booking

        const existingBooking = await pool.query(

            `
            SELECT *
            FROM bookings

            WHERE offering_id = $1
            AND date = $2
            AND session = $3
            `,

            [offering_id, date, session]
        );

        if (existingBooking.rows.length > 0) {

            return res.status(400).json({

                error:
                'This session is already booked'

            });
        }

        const newBooking = await pool.query(

            `
            INSERT INTO bookings (

                client_id,

                offering_id,

                date,

                session,

                location,

                payment_id

            )

            VALUES ($1, $2, $3, $4, $5, $6)

            RETURNING *
            `,

            [

                client_id,

                offering_id,

                date,

                session,

                location,

                payment_id
            ]
        );

        console.log('BOOKING CREATED');

        res.status(201).json(
            newBooking.rows[0]
        );

    } catch (err) {

        console.error(err);

        res.status(500).json({

            error:
            'Server error'
        });
    }
};

// Get bookings (for Client or Photographer)
const getBookings = async (req, res) => {
    const user_id = req.user.id;
    const role = req.user.role;

    try {
        let query = '';
        let params = [user_id];

        if (role === 'client') {
            // Client sees their own bookings
            query = `
        SELECT b.*, o.title as offering_title, o.price, o.image_url, u.username as photographer_name 
        FROM bookings b
        JOIN photography_offerings o ON b.offering_id = o.id
        JOIN users u ON o.photographer_id = u.id
        WHERE b.client_id = $1
      `;
        } else if (role === 'photographer') {
            // Photographer sees bookings for their offerings
            query = `
        SELECT b.*, o.title as offering_title, o.price, o.image_url, u.username as client_name 
        FROM bookings b
        JOIN photography_offerings o ON b.offering_id = o.id
        JOIN users u ON b.client_id = u.id
        WHERE o.photographer_id = $1
      `;
        } else {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        const bookings = await pool.query(query, params);
        res.json(bookings.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

// Update booking status (Photographer: accept/reject, Client: cancel)
const updateBookingStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const user_id = req.user.id;
    const role = req.user.role;

    try {
        // Fetch booking to check ownership
        const bookingResult = await pool.query(`
      SELECT b.*, o.photographer_id 
      FROM bookings b
      JOIN photography_offerings o ON b.offering_id = o.id
      WHERE b.id = $1
    `, [id]);

        if (bookingResult.rows.length === 0) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        const booking = bookingResult.rows[0];

        // Authorization logic
        if (role === 'photographer') {
            if (booking.photographer_id !== user_id) {
                return res.status(403).json({ error: 'Not authorized' });
            }
            if (!['accepted', 'rejected'].includes(status)) {
                return res.status(400).json({ error: 'Invalid status update for photographer' });
            }
        } else if (role === 'client') {
            if (booking.client_id !== user_id) {
                return res.status(403).json({ error: 'Not authorized' });
            }
            if (status !== 'cancelled') {
                return res.status(400).json({ error: 'Client can only cancel bookings' });
            }
        } else {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        const updatedBooking = await pool.query(
            'UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *',
            [status, id]
        );

        res.json(updatedBooking.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Server error' });
    }
};

const checkAvailability =
async (req, res) => {

    try {

        const {
            offering_id,
            date,
            session
        } = req.body;

        const existing =
        await pool.query(

            `SELECT * FROM bookings

             WHERE offering_id = $1
             AND date = $2
             AND time_slot = $3
             AND status != 'cancelled'`,

            [
                offering_id,
                date,
                session
            ]
        );

        if (
            existing.rows.length > 0
        ) {

            return res.json({
                available: false
            });
        }

        return res.json({
            available: true
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: 'Server error'
        });
    }
};

module.exports = {
    createBooking,
    getBookings,
    updateBookingStatus,
    checkAvailability
};