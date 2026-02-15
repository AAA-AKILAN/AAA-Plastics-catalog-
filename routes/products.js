const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const multer = require('multer');
const path = require('path');

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Middleware to check auth
const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    }
};

// Get all products (with optional category filter)
router.get('/', async (req, res) => {
    try {
        const whereClause = {};
        if (req.query.category) {
            whereClause.CategoryId = req.query.category;
        }

        // Sorting
        const order = [];
        if (req.query.sort === 'price_asc') order.push(['price', 'ASC']);
        else if (req.query.sort === 'price_desc') order.push(['price', 'DESC']);
        else order.push(['createdAt', 'DESC']); // Default newest

        const products = await Product.findAll({
            where: whereClause,
            include: Category,
            order: order
        });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single product
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, { include: Category });
        if (product) res.json(product);
        else res.status(404).json({ message: 'Product not found' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create product (Protected)
router.post('/', isAuthenticated, upload.single('image'), async (req, res) => {
    try {
        const productData = {
            name: req.body.name,
            description: req.body.description,
            price: parseFloat(req.body.price),
            stock: parseInt(req.body.stock) || 0,
            CategoryId: req.body.categoryId,
            imageUrl: req.file ? '/uploads/' + req.file.filename : null
        };
        const product = await Product.create(productData);
        res.status(201).json(product);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
});

// Update product (Protected)
router.put('/:id', isAuthenticated, upload.single('image'), async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });

        const updatedData = {
            name: req.body.name,
            description: req.body.description,
            price: parseFloat(req.body.price),
            stock: parseInt(req.body.stock),
            CategoryId: req.body.categoryId
        };

        if (req.file) {
            updatedData.imageUrl = '/uploads/' + req.file.filename;
        }

        await product.update(updatedData);
        res.json(product);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete product (Protected)
router.delete('/:id', isAuthenticated, async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (product) {
            await product.destroy();
            res.json({ message: 'Product deleted' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
