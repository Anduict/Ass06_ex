const express = require('express');

const app = express();

const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// GET request
app.get('/', (req, res) => {
    res.send('Welcome to WabiSkills 9th Round!');
});

// POST request
app.post('/register', (req, res) => {
    const { fullName, email, course } = req.body;

    res.send(`Registration successful!
    Name: ${fullName}
    Email: ${email}
    Course: ${course}`);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});