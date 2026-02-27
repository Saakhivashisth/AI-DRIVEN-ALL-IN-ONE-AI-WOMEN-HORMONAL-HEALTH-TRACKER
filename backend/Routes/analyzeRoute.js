import express from "express";
import { GoogleGenAI } from "@google/genai";
import DailyLog from "../Models/DailyLog.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    if (!process.env.GOOGLE_API_KEY) {
      return res.status(500).json({ error: "API Key missing in .env" });
    }

    const {
      userId,
      conditionLens,
      morning,
      breakfast,
      lunch,
      snacks,
      dinner,
      workout,
      steps,
      mood,
      sleepHours,
      notes,
    } = req.body;

    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_API_KEY,
    });

    const prompt = `
You are an expert women's health and nutrition coach specializing in hormonal health.
Analyze the following daily log for a user focusing on: ${conditionLens || "General Wellness"}.

Here is the log:
Morning routine: ${morning || "Not provided"}
Breakfast: ${breakfast || "Not provided"}
Lunch: ${lunch || "Not provided"}
Evening Snacks: ${snacks || "Not provided"}
Dinner: ${dinner || "Not provided"}
Workout: ${workout || "Not provided"}
Steps: ${steps || 0}
Mood: ${mood || "Not provided"}
Sleep: ${sleepHours || 0} hours
Additional Notes: ${notes || "None"}

Generate a detailed, highly structured JSON response. YOU MUST STRICTLY FOLLOW THIS EXACT JSON FORMAT AND RETURN NOTHING ELSE. DO NOT WRAP IN MARKDOWN BLOCKS. 

CRITICAL CONSTRAINT: Keep EVERY text field extremely short, punchy, and concise. Do NOT exceed 1-2 thin sentences for any description. The UI has limited space.

{
  "score": "6.5",
  "scoreMessage": "Solid performance, let's refine the recovery.",
  "scoreSubtext": "Your metabolic efficiency was peak during your morning window, but your circadian alignment dipped post-sundown.",
  "scoreTags": [
    {"label": "Active Metabolism", "color": "green"},
    {"label": "Optimal Hydration", "color": "blue"},
    {"label": "Sleep Lag", "color": "orange"}
  ],
  "goodPoints": [
    {
      "title": "Consistent Movement",
      "description": "You maintained a steady heart rate variance throughout your 30-minute walk."
    }
  ],
  "improvements": [
    {
      "title": "Evening Blue Light",
      "priority": "HIGH PRIORITY",
      "description": "Late screen use delayed melatonin production by an estimated 42 minutes."
    }
  ],
  "scorecard": [
    {"factor": "Cortisol", "status": "GOOD", "detail": "Rhythm"},
    {"factor": "Melatonin", "status": "NEEDS BOOST", "detail": "Prep"}
  ],
  "upgrades": [
    {"time": "Morning", "title": "Delay Caffeine", "action": "Wait 90 minutes after waking"}
  ],
  "bottomLine": "You're doing remarkably well with activity and nutrition consistency. Keep going!"
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let aiText = response.text.trim();
    if (aiText.startsWith("\`\`\`json")) {
      aiText = aiText.replace(/^\`\`\`json\n/, "").replace(/\n\`\`\`$/, "");
    } else if (aiText.startsWith("\`\`\`")) {
      aiText = aiText.replace(/^\`\`\`\n/, "").replace(/\n\`\`\`$/, "");
    }

    let aiAnalysis;
    try {
      aiAnalysis = JSON.parse(aiText);
    } catch (parseError) {
      console.error("Failed to parse AI JSON:", aiText);
      return res
        .status(500)
        .json({ error: "AI returned invalid JSON format." });
    }

    // Save to DB if userId is provided, but don't block the response if DB fails (e.g., IP not whitelisted)
    if (userId) {
      try {
        const log = await DailyLog.create({
          user: userId,
          conditionLens,
          morning,
          breakfast,
          lunch,
          snacks,
          dinner,
          workout,
          steps,
          mood,
          sleepHours,
          notes,
          aiAnalysis,
        });
        return res.status(200).json({ log, analysis: aiAnalysis });
      } catch (dbError) {
        console.error("DB Save Error (Likely IP Whitelist):", dbError.message);
        // Continue and just return the analysis anyway
      }
    }

    res.json({ analysis: aiAnalysis });
  } catch (error) {
    console.error("AI ERROR:", error);
    res.status(500).json({
      error: "Failed to generate AI analysis. Check backend console.",
    });
  }
});

// GET all history for a user
router.get("/history/:userId", async (req, res) => {
  try {
    const logs = await DailyLog.find({ user: req.params.userId }).sort({
      createdAt: -1,
    });
    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch logs." });
  }
});

// GET / POST generate a 7-day weekly summary using AI
router.post("/weekly/:userId", async (req, res) => {
  try {
    // 1. Fetch the last 7 logs
    const logs = await DailyLog.find({ user: req.params.userId })
      .sort({ createdAt: -1 })
      .limit(7);

    if (logs.length === 0) {
      return res.status(400).json({ error: "No logs found to summarize." });
    }

    // 2. Format logs for the AI prompt
    const logsSummary = logs
      .map((log, index) => {
        return `Day ${index + 1}: Mood: ${log.mood}, Steps: ${log.steps}, Sleep: ${log.sleepHours}h. Notes: ${log.notes}. Diet basics: Morning-${log.morning}, Breakfast-${log.breakfast}, Dinner-${log.dinner}. AI gave rating: ${log.rating || "N/A"}`;
      })
      .join("\\n\\n");

    const conditionLens = logs[0].conditionLens || "General Wellness";

    // 3. Prompt AI for a Weekly Rollup
    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_API_KEY,
    });

    const prompt = `
You are an expert women's health coach. Review the following ${logs.length} days of logs for a user focusing on: ${conditionLens}.

Logs:
${logsSummary}

Generate a beautiful, structured JSON "Weekly Rollup" report. YOU MUST STRICTLY FOLLOW THIS EXACT FORMAT AND ONLY RETURN JSON. DO NOT WRAP IN MARKDOWN BLOCKS.

CRITICAL CONSTRAINT: Keep EVERY text field extremely short, punchy, and concise. Do NOT exceed 1-2 thin sentences for any description. The frontend UI modal has limited space.

{
  "score": "Overall Trajectory: Upward/Stable/Needs Attention",
  "scoreMessage": "Your weekly overview summary.",
  "scoreSubtext": "A brief analysis of your macroscopic trends.",
  "scoreTags": [
    {"label": "Trend 1", "color": "green"}
  ],
  "goodPoints": [
    {
      "title": "Weekly Highlight",
      "description": "What they did well consistently over the week."
    }
  ],
  "improvements": [
    {
      "title": "Weekly Pattern",
      "priority": "OBSERVATION",
      "description": "Patterns you noticed, e.g., low sleep correlating with bad mood."
    }
  ],
  "scorecard": [],
  "upgrades": [
    {"time": "Next Week", "title": "Blueprint Step", "action": "Specific, actionable 3-step action plan"}
  ],
  "bottomLine": "Overall conclusion for the week."
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let aiText = response.text.trim();
    if (aiText.startsWith("\`\`\`json")) {
      aiText = aiText.replace(/^\`\`\`json\n/, "").replace(/\n\`\`\`$/, "");
    } else if (aiText.startsWith("\`\`\`")) {
      aiText = aiText.replace(/^\`\`\`\n/, "").replace(/\n\`\`\`$/, "");
    }

    let weeklySummary;
    try {
      weeklySummary = JSON.parse(aiText);
    } catch (parseError) {
      console.error("Failed to parse Weekly AI JSON:", aiText);
      return res
        .status(500)
        .json({ error: "AI returned invalid JSON format for weekly rollup." });
    }

    res.status(200).json({ weeklySummary });
  } catch (error) {
    console.error("Weekly AI Error:", error);
    res.status(500).json({ error: "Failed to generate weekly rollup." });
  }
});

export default router;
