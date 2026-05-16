import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-load Gemini
let ai: GoogleGenAI | null = null;
function getAI() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set in environment variables.");
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

// API Routes
app.post("/api/generate-outreach", async (req, res) => {
  try {
    const { donorName, patientName, donorHistory, relationshipScore } = req.body;
    const aiInstance = getAI();

    const prompt = `
      You are the "Compassion Memory Engine" for BloodBridge Nexus, an AI blood care platform.
      Generate a highly personalized, emotionally intelligent outreach message for a donor.
      
      Donor Name: ${donorName}
      Patient Name: ${patientName}
      Donor History: ${donorHistory}
      Relationship Score: ${relationshipScore}/100
      
      Context: The patient needs a B+ transfusion. The donor has helped this specific patient or similar cases before.
      Goal: Use psychological reinforcement loops. Make them feel remembered and valued. 
      Avoid being robotic. Be warm, urgent but respectful, and highlight their impact.
      
      Keep it under 300 characters for SMS/WhatsApp.
    `;

    const result = await aiInstance.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });
    const text = result.text;
    res.json({ message: text?.trim() });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Failed to generate message" });
  }
});

app.post("/api/analyze-voice", async (req, res) => {
  try {
    const { transcript } = req.body;
    const aiInstance = getAI();

    const prompt = `
      Analyze the following transcript of a blood request voice message (possibly in regional Indian languages like Telugu, Hindi, or mixing with English).
      Extract the intent, blood type needed, location, and urgency.
      
      Transcript: "${transcript}"
      
      Return a JSON object with:
      {
        "intent": "request" | "offer" | "query",
        "bloodType": string | null,
        "location": string | null,
        "urgency": "critical" | "standard",
        "detectedLanguage": string
      }
    `;

    const result = await aiInstance.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });
    const text = result.text;
    // Clean up potential markdown code blocks
    const cleaned = text?.replace(/```json|```/g, "").trim() || "{}";
    res.json(JSON.parse(cleaned));
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Failed to analyze voice transcript" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
