const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

// Sample order data
let orders = [];
let orderIdCounter = 1;

app.get('/health', (req, res) => {
    res.json({ status: 'OK', service: 'Order Service', timestamp: new Date() });
});

app.get('/orders', (req, res) => {
    res.json(orders);
});

app.get('/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
});

app.post('/orders', (req, res) => {
    const { userId, products, totalAmount } = req.body;
    
    const newOrder = {
        id: orderIdCounter++,
        userId,
        products,
        totalAmount: parseFloat(totalAmount),
        status: 'pending',
        createdAt: new Date()
    };
    
    orders.push(newOrder);
    res.status(201).json(newOrder);
});

app.put('/orders/:id/status', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    
    order.status = req.body.status;
    res.json(order);
});

app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
});
