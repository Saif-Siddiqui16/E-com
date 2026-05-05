const Config = require('../models/Config');

// @desc    Get store config
// @route   GET /api/config
// @access  Public
const getConfig = async (req, res) => {
    try {
        let config = await Config.findOne();
        if (!config) {
            config = await Config.create({}); // Create default if doesn't exist
        }
        res.json(config);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update store config
// @route   PUT /api/config
// @access  Private/Admin
const updateConfig = async (req, res) => {
    try {
        let config = await Config.findOne();
        if (config) {
            config.storeName = req.body.storeName || config.storeName;
            config.contactEmail = req.body.contactEmail || config.contactEmail;
            config.contactPhone = req.body.contactPhone || config.contactPhone;
            config.taxRate = req.body.taxRate || config.taxRate;
            config.shippingFee = req.body.shippingFee || config.shippingFee;
            config.globalDiscount = req.body.globalDiscount || config.globalDiscount;
            config.bannerText = req.body.bannerText || config.bannerText;
            config.categories = req.body.categories || config.categories;
            config.sizes = req.body.sizes || config.sizes;
            config.colors = req.body.colors || config.colors;
            config.updatedAt = Date.now();

            const updatedConfig = await config.save();
            res.json(updatedConfig);
        } else {
            res.status(404).json({ message: 'Config not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getConfig, updateConfig };
