const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (we'll replace with PostgreSQL later)
let users = [];
let userIdCounter = 1;

// Routes
app.get('/health', (req, res) => {
    res.json({ status: 'OK', service: 'User Service', timestamp: new Date() });
});

app.post('/register', async (req, res) => {
    try {
        const { email, password, name } = req.body;
        
        // Check if user exists
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create user
        const user = {
            id: userIdCounter++,
            email,
            password: hashedPassword,
            name,
            createdAt: new Date()
        };
        
        users.push(user);
        
        // Generate token
        const token = jwt.sign({ userId: user.id }, 'your-secret-key', { expiresIn: '24h' });
        
        res.status(201).json({
            message: 'User created successfully',
            user: { id: user.id, email: user.email, name: user.name },
            token
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Find user
        const user = users.find(user => user.email === email);
        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        
        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }
        
        // Generate token
        const token = jwt.sign({ userId: user.id }, 'your-secret-key', { expiresIn: '24h' });
        
        res.json({
            message: 'Login successful',
            user: { id: user.id, email: user.email, name: user.name },
            token
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get all users (for testing)
app.get('/users', (req, res) => {
    res.json(users.map(user => ({ id: user.id, email: user.email, name: user.name })));
});

app.listen(PORT, () => {
    console.log('User Service is running on port ' + PORT);
    console.log('Health check: http://localhost:' + PORT + '/health');
});
