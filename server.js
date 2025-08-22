require('dotenv').config();
console.log("Starting server...");

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set view engine to EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to log every request
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Student routes
const studentRoutes = require('./routes/studentRoutes');
app.use('/students', studentRoutes);

// ✅ FIXED: Redirect root to students page
app.get('/', (req, res) => {
    res.redirect('/students');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Keep process alive
process.on('SIGINT', () => {
    console.log('Server shutting down');
    process.exit(0);
});

// Export for Vercel deployment
module.exports = app;