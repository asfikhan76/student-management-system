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

// MongoDB connection with timeout settings
mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 30000, // 30 seconds
    socketTimeoutMS: 45000, // 45 seconds
    connectTimeoutMS: 30000, // 30 seconds
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Student routes
const studentRoutes = require('./routes/studentRoutes');
app.use('/students', studentRoutes);

// Simple homepage without MongoDB dependency
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Student Management System</title>
            <style>
                body { 
                    font-family: 'Inter', 'Segoe UI', sans-serif; 
                    text-align: center; 
                    padding: 50px; 
                    background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #dbeafe 100%);
                    min-height: 100vh;
                }
                .container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: rgba(255, 255, 255, 0.95);
                    padding: 40px;
                    border-radius: 20px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
                    backdrop-filter: blur(10px);
                }
                h1 { 
                    color: #2563eb; 
                    font-size: 2.5rem;
                    margin-bottom: 20px;
                    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                p {
                    color: #64748b;
                    font-size: 1.2rem;
                    margin-bottom: 30px;
                }
                .btn {
                    display: inline-block;
                    padding: 15px 35px;
                    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
                    color: white;
                    text-decoration: none;
                    border-radius: 50px;
                    font-weight: 600;
                    font-size: 1.1rem;
                    transition: all 0.3s ease;
                    box-shadow: 0 5px 15px rgba(37, 99, 235, 0.3);
                }
                .btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Student Management System</h1>
                <p>Welcome to the Student Management Portal - Manage your students with ease</p>
                <a href="/students" class="btn">Go to Students Dashboard</a>
            </div>
        </body>
        </html>
    `);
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