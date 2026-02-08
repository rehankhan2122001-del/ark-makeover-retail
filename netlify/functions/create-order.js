const Razorpay = require('razorpay');

exports.handler = async (event) => {
    // Only allow POST requests
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Method Not Allowed" };
    }

    try {
        const { amount } = JSON.parse(event.body);

        const razorpay = new Razorpay({
            key_id: 'rzp_live_SDIuJG0YAfeH8b', 
            key_secret: 'PASTE_YOUR_SECRET_KEY_HERE' // You must get this from Razorpay Settings
        });

        const options = {
            amount: amount, 
            currency: "INR",
            receipt: "receipt_" + Math.random().toString(36).substring(7),
        };

        const order = await razorpay.create(options);

        return {
            statusCode: 200,
            headers: { 
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*" 
            },
            body: JSON.stringify(order),
        };
    } catch (error) {
        console.error("Razorpay Error:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message }),
        };
    }
};