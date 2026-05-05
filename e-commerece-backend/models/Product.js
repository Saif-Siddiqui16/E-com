const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    stock: { type: Number, required: true, default: 0 },
    category: { type: String, required: true },
    description: { type: String },
    images: [{ type: String }], // Cloudinary URLs
    status: { type: String, enum: ['Active', 'Low Stock', 'Out of Stock'], default: 'Active' },
    sizes: [{ type: String }], // e.g. ["1 Liter", "4 Liters"]
    colors: [{ type: String }], // Hex codes
    createdAt: { type: Date, default: Date.now }
});

// Auto-update status based on stock before saving
productSchema.pre('save', function() {
    if (this.stock === 0) this.status = 'Out of Stock';
    else if (this.stock < 10) this.status = 'Low Stock';
    else this.status = 'Active';
});

module.exports = mongoose.model('Product', productSchema);
