import DailyLog from "../Models/DailyLog.js";
import { getAIFeedback } from "../utils/aiPrompt.js";

export const analyzeLog = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Log text is required" });
    }

    console.log("Saving log:", text);

    // AI should return structured JSON
    const aiResponse = await getAIFeedback(text);

    /*
      Expected AI response format:
      {
        feedback: "...",
        corrections: ["..."],
        hormonalInsight: "...",
        score: 7
      }
    */

    const log = await DailyLog.create({
      text,
      rating: aiResponse.score,
      aiMessage: aiResponse.feedback,
      feedback: aiResponse.corrections,
      hormonalInsight: aiResponse.hormonalInsight
    });

    res.status(200).json(log);

  } catch (error) {
    console.error("Analyze error:", error);
    res.status(500).json({ message: "Analysis failed" });
  }
};