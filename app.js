const express = require('express');
const app = express();
const port = 8080;

// Main route
app.get('/', (req, res) => {
    const version = process.env.APP_VERSION || '1.0.0';
    res.json({
        message: "Hello from the local GitOps pipeline!",
        version: version
    });
});

// Health check route for Kubernetes probes
app.get('/health', (req, res) => {
    res.json({ status: "healthy" });
});

app.listen(port, () => {
    console.log(`Application running on port ${port}`);
});