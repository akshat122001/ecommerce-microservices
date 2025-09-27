console.log('🚀 Starting server...');

try {
    const express = require('express');
    console.log('✅ Express imported successfully');
    
    const { createProxyMiddleware } = require('http-proxy-middleware');
    console.log('✅ Proxy middleware imported successfully');
    
    const app = express();
    console.log('✅ Express app created');
    
    const PORT = 3000;
    
    app.get('/health', (req, res) => {
        console.log('Health endpoint called');
        res.json({ status: 'OK' });
    });
    
    console.log('✅ Routes configured');
    
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`✅ Server successfully listening on port ${PORT}`);
        console.log('✅ Server is running and ready for connections');
    });
    
    console.log('✅ app.listen() called');
    
} catch (error) {
    console.error('❌ Error starting server:', error);
    process.exit(1);
}

// Keep the process alive
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});

console.log('✅ Server startup process completed');
