const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

// Health check endpoint
app.get('/health', (req, res) => {
    console.log('Health check called at:', new Date().toISOString());
    res.status(200).json({ 
        status: 'OK', 
        service: 'API Gateway',
        timestamp: new Date().toISOString()
    });
});

// Proxy middleware configuration
app.use('/api/users', createProxyMiddleware({
    target: 'http://localhost:3001',
    changeOrigin: true,
    pathRewrite: {
        '^/api/users': '/',
    },
}));

app.use('/api/products', createProxyMiddleware({
    target: 'http://localhost:3002',
    changeOrigin: true,
    pathRewrite: {
        '^/api/products': '/',
    },
}));

app.use('/api/orders', createProxyMiddleware({
    target: 'http://localhost:3003',
    changeOrigin: true,
    pathRewrite: {
        '^/api/orders': '/',
    },
}));

// Start server with comprehensive error handling
const startServer = async () => {
    try {
        const server = app.listen(PORT, '0.0.0.0', () => {
            const address = server.address();
            console.log('✅ Server started successfully!');
            console.log('📍 Server details:');
            console.log('   - Address:', address.address);
            console.log('   - Port:', address.port);
            console.log('   - Family:', address.family);
            console.log('🔗 Health check: http://localhost:' + PORT + '/health');
        });

        server.on('error', (error) => {
            if (error.code === 'EADDRINUSE') {
                console.error('❌ Port 3000 is already in use!');
                console.log('💡 Solution: Kill the process using port 3000 or use a different port');
            } else {
                console.error('❌ Server error:', error);
            }
            process.exit(1);
        });

        // Verify server is actually listening
        server.on('listening', () => {
            console.log('🎯 Server is now listening for connections');
        });

    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});

// Start the server
startServer();
