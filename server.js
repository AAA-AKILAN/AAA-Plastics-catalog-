const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
const { sequelize } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Session Setup
app.use(session({
    secret: 'supersecretkey', // Change this in production
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// Database Connection
sequelize.authenticate()
    .then(() => console.log('Database connected...'))
    .catch(err => console.log('Error: ' + err));

// Sync Database
sequelize.sync({ force: false }) // Set force: true to drop tables
    .then(() => console.log('Database synced'))
    .catch(err => console.log('Error syncing database: ' + err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/products', require('./routes/products'));
app.use('/api/dashboard', require('./routes/dashboard'));

// Serve Frontend for any other route (SPA-like behavior or specific pages)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin', 'login.html')); // Redirect to login
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
