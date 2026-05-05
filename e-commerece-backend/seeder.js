const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await Product.deleteMany();

        // Create Admin User
        const adminPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            name: 'Admin User',
            email: 'admin@oxidur.com',
            password: 'admin123', // Model's pre-save hook will hash it again if we are not careful
            role: 'admin'
        });

        // Create initial products
        const products = [
            {
                name: 'OXIDUR® 1 Liter — Satin Black',
                sku: 'OXD-1L-NEG',
                price: 1800,
                stock: 24,
                category: 'Enamels',
                description: 'Premium anti-rust enamel paint.',
                sizes: ['1 Liter', '4 Liters'],
                colors: ['#1A1A1A', '#6B7280']
            },
            {
                name: 'OXIDUR® 4 Liters — Matte White',
                sku: 'OXD-4L-WHT',
                price: 5400,
                stock: 5,
                category: 'Enamels',
                description: 'Durable matte white for large surfaces.',
                sizes: ['4 Liters', '10 Liters'],
                colors: ['#FFFFFF']
            }
        ];

        await Product.insertMany(products);

        console.log('✅ Data Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error(`❌ Error seeding data: ${error.message}`);
        process.exit(1);
    }
};

seedData();
