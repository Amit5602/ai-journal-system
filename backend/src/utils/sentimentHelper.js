function getEmotionFromSentiment(score, text) {
    if (score > 3) return "joyful";
    if (score > 0) return "calm";
    if (score < -3) return "distressed";
    if (score < 0) return "anxious";
    
    const lowerText = text.toLowerCase();
    if (lowerText.includes('tired') || lowerText.includes('exhausted')) return "tired";
    if (lowerText.includes('nature') || lowerText.includes('peace')) return "peaceful";
    
    return "neutral";
}

module.exports = { getEmotionFromSentiment };
