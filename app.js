
const express = require('express');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Express Server!');
});
app.get('/signup', (req, res) => {
    res.send('Welcome to Signup!');
});
app.get('/signin', (req, res) => {
    res.send('Welcome to signin!');
});

// Test API Route
app.get('/api', (req, res) => {
    res.json({
        success: true,
        message: 'API is working successfully!'
    });
});

// POST Route
app.post('/api/users', (req, res) => {
    const user = req.body;

    res.status(201).json({
        success: true,
        message: 'User created successfully!',
        data: user
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
