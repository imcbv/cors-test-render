const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Render CORS test server is running!' });
});

// CORS test endpoint
app.post('/test', (req, res) => {
  res.json({
    success: true,
    provider: 'Render.com',
    message: 'CORS test successful from corporate network!',
    timestamp: new Date().toISOString(),
    received: req.body,
    method: req.method
  });
});

// Handle preflight requests
app.options('/test', (req, res) => {
  res.status(200).end();
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});