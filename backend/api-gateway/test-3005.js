const express = require('express');
const app = express();
const PORT = 3005;

app.get('/health', (req, res) => {
    res.json({ status: 'OK', port: PORT });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server running on port ${PORT}`);
});
