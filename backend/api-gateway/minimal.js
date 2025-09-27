console.log('Starting minimal server...');

const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'OK' }));
    } else {
        res.writeHead(404);
        res.end('Not found');
    }
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Minimal HTTP server running on port 3000');
});

// Keep process alive
setInterval(() => {}, 1000);
