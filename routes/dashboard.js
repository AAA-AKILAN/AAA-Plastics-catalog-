const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');

// Get Dashboard Stats
router.get('/stats', async (req, res) => {
    try {
        const totalProducts = await Product.count();
        const totalCategories = await Category.count();
        const recentProducts = await Product.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            include: Category
        });

        res.json({
            totalProducts,
            totalCategories,
            recentProducts
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
