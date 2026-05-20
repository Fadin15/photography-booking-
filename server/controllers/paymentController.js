const Razorpay = require('razorpay');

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

        // REAL PAYMENT VERIFIED

        // create booking now

        // Example:
        // await db.query(...)

        console.log('PAYMENT VERIFIED');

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