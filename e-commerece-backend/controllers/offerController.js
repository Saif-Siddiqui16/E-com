const Offer = require('../models/Offer');

// @desc    Get all active offers
// @route   GET /api/offers
// @access  Public
const getOffers = async (req, res) => {
    try {
        const offers = await Offer.find({ isActive: true }).populate('linkedProducts');
        res.json(offers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create an offer
// @route   POST /api/offers
// @access  Private/Admin
const createOffer = async (req, res) => {
    try {
        const { title, badge, description, price, oldPrice, image, darkTheme, includedItems, linkedProducts } = req.body;
        const offer = new Offer({
            title, badge, description, price, oldPrice, image, darkTheme, includedItems, linkedProducts
        });
        const createdOffer = await offer.save();
        res.status(201).json(createdOffer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete an offer
// @route   DELETE /api/offers/:id
// @access  Private/Admin
const deleteOffer = async (req, res) => {
    try {
        const offer = await Offer.findById(req.params.id);
        if (offer) {
            await offer.deleteOne();
            res.json({ message: 'Offer removed' });
        } else {
            res.status(404).json({ message: 'Offer not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getOffers, createOffer, deleteOffer };
