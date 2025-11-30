import express from "express";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body?.message;

        if (!userMessage) {
            return res.status(400).json({ error: "Message is required in the request body" });
        }

        // Call Gemini AI
        const result = await model.generateContent(userMessage);

        // Get the AI response
        const reply = result?.response?.text() || "No response from AI";

        // Send JSON response
        res.json({ reply });

    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ error: "AI Error", details: error.message });
    }
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server started at port: ${PORT}`);
});
