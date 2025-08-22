const express = require('express');
const router = express.Router();
const Student = require('../models/student');

// GET - Display all students (with search and sort functionality)
router.get('/', async (req, res) => {
    try {
        const searchQuery = req.query.search;
        const sortBy = req.query.sort;
        let students;
        let sortOptions = {};
        
        // Handle sorting
        if (sortBy === 'name') {
            sortOptions = { name: 1 }; // A-Z
        } else if (sortBy === 'gpa') {
            sortOptions = { gpa: -1 }; // Highest first
        } else if (sortBy === 'date') {
            sortOptions = { createdAt: -1 }; // Newest first
        }
        
        if (searchQuery) {
            // Search by name OR department with sorting
            students = await Student.find({
                $or: [
                    { name: { $regex: searchQuery, $options: 'i' } },
                    { department: { $regex: searchQuery, $options: 'i' } }
                ]
            }).sort(sortOptions);
        } else {
            // Get all students with sorting
            students = await Student.find().sort(sortOptions);
        }
        
        res.render('students', { 
            students: students,
            searchQuery: searchQuery || '',
            sortBy: sortBy || ''
        });
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

// GET - Show add student form
router.get('/add', (req, res) => {
    res.render('addStudent');
});

// POST - Add a new student
router.post('/add', async (req, res) => {
    try {
        const newStudent = new Student({
            name: req.body.name,
            rollNumber: req.body.rollNumber,
            email: req.body.email,
            department: req.body.department,
            gpa: req.body.gpa
        });
        
        await newStudent.save();
        res.redirect('/students');
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

// GET - Show edit student form
router.get('/edit/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('editStudent', { student: student });
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

// POST - Update student
router.post('/edit/:id', async (req, res) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/students');
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

// POST - Delete student
router.post('/delete/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/students');
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

// GET - View single student details
router.get('/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.render('studentDetails', { student: student });
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

module.exports = router;