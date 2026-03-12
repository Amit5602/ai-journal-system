const db = require('../config/db');
const { encrypt, decrypt } = require('../utils/encryption');
const { getEmotionFromSentiment } = require('../utils/sentimentHelper');
const Sentiment = require('sentiment');
const crypto = require('crypto');
const llmService = require('../services/llmService');

const sentiment = new Sentiment();

exports.createEntry = async (req, res, next) => {
    try {
        const { userId, ambience, text } = req.body;
        if (!userId || !ambience || !text) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        const encryptedText = encrypt(text);
        const query = `INSERT INTO entries (userId, ambience, text) VALUES (?, ?, ?)`;
        db.run(query, [userId, ambience, encryptedText], function(err) {
            if (err) return next(err);
            res.status(201).json({ id: this.lastID, message: "Entry stored securely" });
        });
    } catch (error) {
        next(error);
    }
};

exports.getEntries = async (req, res, next) => {
    try {
        const userId = req.params.userId;
        db.all(`SELECT * FROM entries WHERE userId = ? ORDER BY timestamp DESC`, [userId], (err, rows) => {
            if (err) return next(err);
            const decryptedRows = rows.map(row => ({
                ...row,
                text: decrypt(row.text)
            }));
            res.json(decryptedRows);
        });
    } catch (error) {
        next(error);
    }
};

exports.analyzeEntry = async (req, res, next) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ error: "Missing text" });

        const textHash = crypto.createHash('sha256').update(text).digest('hex');

        db.get(`SELECT analysis_result FROM analysis_cache WHERE text_hash = ?`, [textHash], async (err, cached) => {
            if (cached) return res.json(JSON.parse(cached.analysis_result));

            // Try Gemini (Real LLM)
            let finalResponse = await llmService.analyzeEmotion(text);

            // Fallback to local if Gemini fails
            if (!finalResponse) {
                const result = sentiment.analyze(text);
                const emotion = getEmotionFromSentiment(result.score, text);
                const stopwords = ['the', 'and', 'was', 'felt', 'after', 'today', 'with', 'this', 'that', 'for'];
                const keywords = text.toLowerCase()
                    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"")
                    .split(/\s+/)
                    .filter(word => word.length > 3 && !stopwords.includes(word))
                    .slice(0, 5);

                finalResponse = { 
                    emotion, 
                    keywords, 
                    summary: result.score > 0 ? `User had a positive experience, feeling ${emotion}.` : `User experienced ${emotion} feelings.` 
                };
            }

            db.run(`INSERT OR REPLACE INTO analysis_cache (text_hash, analysis_result) VALUES (?, ?)`, [textHash, JSON.stringify(finalResponse)]);
            res.json(finalResponse);
        });
    } catch (error) {
        next(error);
    }
};

exports.getInsights = async (req, res, next) => {
    try {
        const userId = req.params.userId;
        db.all(`SELECT ambience, text FROM entries WHERE userId = ?`, [userId], (err, rows) => {
            if (err) return next(err);
            if (rows.length === 0) return res.json({ totalEntries: 0, topEmotion: "none", mostUsedAmbience: "none", recentKeywords: [] });

            const ambienceCount = {};
            let allText = "";
            const emotionCounts = {};

            rows.forEach(row => {
                const decryptedText = decrypt(row.text);
                ambienceCount[row.ambience] = (ambienceCount[row.ambience] || 0) + 1;
                allText += " " + decryptedText;
                const score = sentiment.analyze(decryptedText).score;
                const emotion = getEmotionFromSentiment(score, decryptedText);
                emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
            });

            const mostUsedAmbience = Object.keys(ambienceCount).reduce((a, b) => ambienceCount[a] > ambienceCount[b] ? a : b);
            const topEmotion = Object.keys(emotionCounts).reduce((a, b) => emotionCounts[a] > emotionCounts[b] ? a : b);
            const stopwords = ['the', 'and', 'was', 'felt', 'after', 'today', 'with', 'this', 'that', 'for', 'listening'];
            const keywordsPool = allText.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").split(/\s+/).filter(word => word.length > 3 && !stopwords.includes(word));

            res.json({ totalEntries: rows.length, topEmotion, mostUsedAmbience, recentKeywords: [...new Set(keywordsPool.slice(-5))] });
        });
    } catch (error) {
        next(error);
    }
};
