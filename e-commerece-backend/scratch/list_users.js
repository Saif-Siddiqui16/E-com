const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();

const listUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const users = await User.find({}, 'name email role');
        console.log('--- ACTUAL DATABASE USERS ---');
        users.forEach(u => console.log(`Name: ${u.name} | Email: ${u.email}`));
        console.log('------------------------------');
        process.exit();
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

listUsers();
