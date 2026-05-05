const { MercadoPagoConfig, Preference, Payment } = require('mercadopago');
const Order = require('../models/Order');
const dotenv = require('dotenv');
dotenv.config();

// Create Preference for Mercado Pago
const createPreference = async (req, res) => {
    try {
        const client = new MercadoPagoConfig({ 
            accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN 
        });

        const preference = new Preference(client);

        const { items, orderId } = req.body;

        const body = {
            items: items.map(item => ({
                id: item.productId || item._id,
                title: item.name,
                unit_price: Number(item.price),
                quantity: Number(item.qty),
                currency_id: 'ARS' // Adjust as needed
            })),
            back_urls: {
                success: `${process.env.FRONTEND_URL}/order-success`,
                failure: `${process.env.FRONTEND_URL}/checkout`,
                pending: `${process.env.FRONTEND_URL}/checkout`
            },
            // Auto_return is kept disabled for localhost compatibility
            external_reference: orderId,
            notification_url: `${process.env.BACKEND_URL || 'https://your-backend-url.com'}/api/payments/webhook`
        };

        const response = await preference.create({ body });
        res.json({ id: response.id, init_point: response.init_point });
    } catch (error) {
        console.error('Mercado Pago Error:', error);
        res.status(500).json({ message: 'Error creating payment preference' });
    }
};

// Webhook for Mercado Pago notifications
const receiveWebhook = async (req, res) => {
    try {
        const paymentId = req.query['data.id'] || req.body.data?.id;
        const type = req.query.type || req.body.type;

        if (type === 'payment') {
            const client = new MercadoPagoConfig({ 
                accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN 
            });
            const payment = new Payment(client);
            const data = await payment.get({ id: paymentId });

            if (data.status === 'approved') {
                const orderId = data.external_reference;
                const order = await Order.findById(orderId);
                if (order) {
                    order.isPaid = true;
                    order.paidAt = Date.now();
                    order.paymentResult = {
                        id: data.id,
                        status: data.status,
                        email_address: data.payer.email
                    };
                    await order.save();
                    console.log(`Order ${orderId} marked as PAID via Webhook`);
                }
            }
        }
        res.status(200).send('OK');
    } catch (error) {
        console.error('Webhook Error:', error);
        res.status(500).json({ message: 'Webhook processing failed' });
    }
};

module.exports = { createPreference, receiveWebhook };
