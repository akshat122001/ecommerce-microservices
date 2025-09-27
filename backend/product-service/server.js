const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Sample product data
let products = [
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics', stock: 15 },
    { id: 2, name: 'Smartphone', price: 699.99, category: 'Electronics', stock: 30 },
    { id: 3, name: 'Headphones', price: 149.99, category: 'Electronics', stock: 50 },
    { id: 4, name: 'Book: DevOps Handbook', price: 29.99, category: 'Books', stock: 100 }
];

let productIdCounter = 5;

app.get('/health', (req, res) => {
    res.json({ status: 'OK', service: 'Product Service', timestamp: new Date() });
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
});

app.post('/products', (req, res) => {
    const { name, price, category, stock } = req.body;
    const newProduct = {
        id: productIdCounter++,
        name,
        price: parseFloat(price),
        category,
        stock: parseInt(stock)
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
});
