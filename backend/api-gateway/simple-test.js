// simple-test.js
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/health', (req, res) => {
    console.log('Health endpoint hit!');
    res.json({ status: 'OK', message: 'Simple server working' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Simple server running on http://localhost:${PORT}`);
});

// Add error handling
app.on('error', (err) => {
    console.error('❌ Server error:', err);
});
