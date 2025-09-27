// Proxy middleware
app.use('/api/users', createProxyMiddleware({
    target: 'http://user-service:3001',  // Keep internal port as 3001
    changeOrigin: true,
    pathRewrite: {
        '^/api/users': '/'
    }
}));

app.use('/api/products', createProxyMiddleware({
    target: 'http://product-service:3002',  // Keep internal port as 3002
    changeOrigin: true,
    pathRewrite: {
        '^/api/products': '/'
    }
}));

app.use('/api/orders', createProxyMiddleware({
    target: 'http://order-service:3003',  // Keep internal port as 3003
    changeOrigin: true,
    pathRewrite: {
        '^/api/orders': '/'
    }
}));
