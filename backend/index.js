import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// GET random riddle
app.get("/riddle", async (req, res) => {
  try {
    const response = await axios.get("https://riddles-api.vercel.app/random");
    res.json(response.data); // { riddle: "...", answer: "..." }
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch riddle" });
  }
});

// POST check answer
app.post("/check", async (req, res) => {
  const { riddle, correctAnswer, userAnswer } = req.body;

  try {
    let reply;
    if (userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase()) {
      reply = "✅ Correct! Well done.";
    } else {
      reply = `❌ Not quite. The correct answer is: ${correctAnswer}`;
    }

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error checking answer" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
