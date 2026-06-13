import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy-initialized GoogleGenAI client to avoid startup crashes if key is omitted initially
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is missing. Please add it down in Secrets / Env settings.");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API Route: AI Sustainability Chat Assistant for Tumpa City
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: "Invalid messages format" });
        return;
      }

      const client = getGeminiClient();

      const systemInstruction = 
        "You are Tumpa, the Sustainability & Intelligence AI Assistant for TUMPA CITY. " +
        "You help citizens and administrators monitor energy-saving, green rewards, waste logistics, " +
        "recycling, and traffic. Tumpa City is a hyper-futuristic, eco-conscious city that balances digital science " +
        "with beautiful organic green systems. Keep your answers concise, encouraging, highly specific, " +
        "and visually formatted with markdown lists and bold accents. Always refer to yourself as the Tumpa City Assistant.";

      const formattedHistory = messages
        .slice(-8) // keep context to last 8 messages
        .map((m: any) => {
          const roleName = m.role === "user" ? "User" : "Tumpa (AI)";
          return `${roleName}: ${m.text || m.content}`;
        })
        .join("\n");

      const prompt = `Conversation history:\n${formattedHistory}\n\nGenerate the next response from Tumpa (AI). Remember to reply in character as Tumpa, the Tumpa City AI Assistant.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with Gemini" });
    }
  });

  // API Route: AI Recommendations / City Optimization Insight
  app.post("/api/recommendations", async (req, res) => {
    try {
      const { sector, currentLoad, currentStatus } = req.body;
      const client = getGeminiClient();

      const prompt = `Give a single sentence, highly actionable and smart urban recommendation for Sector ${sector || "4"}. The sector currently has a grid load of ${currentLoad || "4.2 GW"} and status is ${currentStatus || "Optimal"}. The tip should focus on energy optimization, battery discharge, or maintenance. Keep it under 20 words. Formulate in a professional, brief, data-driven manner.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the Tumpa City AI, a highly technical and precise urban optimizer. Give extremely short, data-led optimizations.",
          temperature: 0.5,
        },
      });

      res.json({ recommendation: response.text || "Optimize distribution flow on the Sector grid to reduce active load by 5%." });
    } catch (error: any) {
      console.error("Recommendations Error:", error);
      // Fallback response for missing/inactive API keys
      res.json({ recommendation: "Optimize HVAC output in sector grid to offset cumulative peak loads." });
    }
  });

  // Vite dev server middleware in development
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
