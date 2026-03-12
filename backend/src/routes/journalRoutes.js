const express = require('express');
const router = express.Router();
const journalController = require('../controllers/journalController');
const rateLimit = require('express-rate-limit');

const analyzeLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    message: { error: "Too many analysis requests, please try again later." }
});

router.post('/journal', journalController.createEntry);
router.get('/journal/:userId', journalController.getEntries);
router.post('/journal/analyze', analyzeLimiter, journalController.analyzeEntry);
router.get('/journal/insights/:userId', journalController.getInsights);

module.exports = router;
