const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require('dotenv');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy-key");

exports.analyzeEmotion = async (text) => {
    try {
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
            console.warn("Gemini API Key missing, falling back to local analysis.");
            return null; // Let the controller handle the fallback
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `Analyze the following journal entry and provide a JSON response with exactly three fields: "emotion" (a single word representing the dominant emotion), "keywords" (an array of 3-5 important words from the text), and "summary" (a one-sentence summary of the user's experience). 
        Journal Text: "${text}"`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        let resultText = response.text();
        
        // Sanitize response (Gemini sometimes adds ```json blocks)
        resultText = resultText.replace(/```json/g, "").replace(/```/g, "").trim();
        
        return JSON.parse(resultText);
    } catch (error) {
        console.error("Gemini API Error:", error.message);
        return null; // Fallback
    }
};
