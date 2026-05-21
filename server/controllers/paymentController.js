const Razorpay = require('razorpay');
const pool = require('../db');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const createOrder = async (req, res) => {

    try {

        const { amount } = req.body;

        const options = {
            amount: amount * 100,
            currency: 'INR',
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);

        res.json(order);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: 'Failed to create order'
        });
    }
};

const crypto = require('crypto');

const verifyPayment = async (req, res) => {

    try {

        const {

            razorpay_order_id,

            razorpay_payment_id,

            razorpay_signature,

            bookingData

        } = req.body;

        const generated_signature = crypto

            .createHmac(
                'sha256',
                process.env.RAZORPAY_KEY_SECRET
            )

            .update(
                razorpay_order_id +
                "|" +
                razorpay_payment_id
            )

            .digest('hex');

        if (
            generated_signature !==
            razorpay_signature
        ) {

            return res.status(400).json({

                success: false,

                message: 'Invalid payment'
            });
        }

        console.log('PAYMENT VERIFIED');

        const {

            offering_id,

            date,

            session,

            location

        } = bookingData;

        // prevent double booking

        const existingBooking = await pool.query(

            `
            SELECT *
            FROM bookings

            WHERE offering_id = $1
            AND date = $2
            AND session = $3
            `,

            [

                offering_id,

                date,

                session
            ]
        );

        if (existingBooking.rows.length > 0) {

            return res.status(400).json({

                success: false,

                message:
                'Session already booked'
            });
        }

        // create booking

        await pool.query(

            `
            INSERT INTO bookings (

                client_id,

                offering_id,

                date,

                time_slot,

                location,

                payment_id,

                status

            )

            VALUES ($1, $2, $3, $4, $5, $6, $7)
            `,

            [

                req.user.id,

                offering_id,

                date,

                session,

                location,

                razorpay_payment_id,

                'pending'
            ]
        );

        console.log('BOOKING CREATED');

        return res.json({

            success: true
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({

            success: false
        });
    }
};
module.exports = {
    createOrder,
    verifyPayment
};