const mongoose = require('mongoose');

const configSchema = new mongoose.Schema({
    storeName: { type: String, default: 'OXIDUR®' },
    contactEmail: { type: String, default: 'info@oxidur.com' },
    contactPhone: { type: String, default: '+54 11 1234-5678' },
    taxRate: { type: Number, default: 21 }, // Percentage
    shippingFee: { type: Number, default: 0 },
    globalDiscount: { type: Number, default: 0 },
    bannerText: { type: String, default: 'Industrial Paint for Professional Protection' },
    categories: { type: [String], default: ['Enamels', 'Industrial', 'Wood', 'Promotions'] },
    sizes: { type: [String], default: ['1 Liter', '4 Liters', '10 Liters', '20 Liters'] },
    colors: [{
        name: String,
        hex: String
    }],
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Config', configSchema);
