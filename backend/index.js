const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const journalRoutes = require('./src/routes/journalRoutes');

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middlewares
// Production CORS: Allow requests from the frontend URL
const corsOptions = {
    origin: process.env.FRONTEND_URL || '*',
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
app.use(bodyParser.json());

// Routes
app.use('/api', journalRoutes);

// Root route for deployment health check
app.get('/', (req, res) => {
    res.send('ArvyaX Journal API is running...');
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
    console.error("Global Error Handler:", err.stack);
    const status = err.status || 500;
    res.status(status).json({
        error: process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
