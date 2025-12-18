import PaymentGateway from "../models/paymentGateway.model.js"
import Stripe from "stripe";


const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);


// const processPayment = async (req, res) => {
//     try {
//         const { user_id, amount, currency, payment_method, description } = req.body;

//         const order_id = `ORD-${Date.now()}`;

//         const paymentIntent = await stripe.paymentIntents.create({
//             amount: amount * 100,      
//             currency: currency || "usd",
//             description: description || "Payment",
//             metadata: {
//                 user_id: user_id,
//                 order_id: order_id
//             }
//         });

//         const payment = await PaymentGateway.create({
//             user_id,
//             order_id,
//             amount,
//             currency: currency || "USD",
//             payment_method,
//             description,
//             payment_status: "pending",
//             transaction_id: paymentIntent.id  
//         });


//         return res.json({
//             status: true,
//             message: "Payment intent created",
//             data: {
//                 order_id: order_id,
//                 payment_intent_id: paymentIntent.id,
//                 client_secret: paymentIntent.client_secret,
//                 payment_intent_status: paymentIntent.status,
//                 db_record: payment
//             }
//         });

//     } catch (error) {
//         console.error(error);
//         return res.json({ status: false, message: error.message });
//     }
// };

const processPayment = async (req, res) => {
    try {
        const { user_id, amount, currency, description } = req.body;

        const order_id = `ORD-${Date.now()}`;

        // Create a Stripe Checkout session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: currency || 'usd',
                        product_data: { name: description || 'Payment' },
                        unit_amount: amount * 100,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `http://localhost:8080/payment-success?order_id=${order_id}`,
            cancel_url: `http://localhost:8080/payment-failed?order_id=${order_id}`,
            metadata: { user_id, order_id }
        });

        
        await PaymentGateway.create({
            user_id,
            order_id,
            amount,
            currency: currency || "USD",
            payment_method: "card",
            description,
            payment_status: "pending",
            transaction_id: session.id
        });

        return res.json({ status: true, sessionId: session.id });
    } catch (error) {
        return  res.json({ status: false, message: error.message });
    }
};

export {
    processPayment,
}