const { sequelize } = require('./config/database');
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const bcrypt = require('bcrypt');

const seedDatabase = async () => {
    try {
        await sequelize.sync({ force: true }); // Reset database
        console.log('Database synced.');

        // Create Admin User
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            username: 'admin',
            password: hashedPassword
        });
        console.log('Admin user created (admin/admin123)');

        // Create Categories
        const categories = await Category.bulkCreate([
            { name: 'Electronics' },
            { name: 'Clothing' },
            { name: 'Home & Garden' },
            { name: 'Books' }
        ]);
        console.log('Categories created.');

        // Create Dummy Products
        await Product.bulkCreate([
            {
                name: 'Smartphone X',
                description: 'Latest model with high-res camera',
                price: 999.99,
                stock: 50,
                CategoryId: categories[0].id,
                imageUrl: 'https://placehold.co/300x200?text=Smartphone'
            },
            {
                name: 'Denim Jacket',
                description: 'Vintage style denim jacket',
                price: 49.99,
                stock: 20,
                CategoryId: categories[1].id,
                imageUrl: 'https://placehold.co/300x200?text=Jacket'
            },
            {
                name: 'Garden Shovel',
                description: 'Durable steel shovel',
                price: 15.00,
                stock: 100,
                CategoryId: categories[2].id,
                imageUrl: 'https://placehold.co/300x200?text=Shovel'
            }
        ]);
        console.log('Dummy products created.');

        console.log('Seeding complete.');
        process.exit();
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedDatabase();
