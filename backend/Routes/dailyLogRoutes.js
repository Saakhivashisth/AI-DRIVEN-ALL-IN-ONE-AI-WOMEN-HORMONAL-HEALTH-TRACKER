import express from "express";
import DailyLog from "../Models/DailyLog.js";
import { analyzeDay } from "../utils/analyzeDay.js";

const router = express.Router();

/**
 * ✅ CREATE DAILY LOG
 * POST /api/logs
 */
router.post("/", async (req, res) => {
  try {
    const { morning, breakfast, lunch, workout, steps, mood } = req.body;

    if (!mood) {
      return res.status(400).json({ error: "Mood is required" });
    }

    const analysis = analyzeDay({ workout, steps, mood });

    const log = await DailyLog.create({
      morning,
      breakfast,
      lunch,
      workout,
      steps: steps || 0,
      mood,
      rating: analysis.rating,
      feedback: analysis.feedback,
      user: req.user?.id, // requires auth middleware
    });

    res.status(201).json(log);
  } catch (error) {
    console.error("Create Log Error:", error);
    res.status(500).json({ error: "Failed to create log" });
  }
});

/**
 * ✅ GET ALL LOGS (User Specific)
 */
router.get("/", async (req, res) => {
  try {
    const logs = await DailyLog.find({ user: req.user?.id })
      .sort({ createdAt: -1 });

    res.json(logs);
  } catch (error) {
    console.error("Fetch Logs Error:", error);
    res.status(500).json({ error: "Failed to fetch logs" });
  }
});

/**
 * ✅ GET LATEST LOG
 */
router.get("/latest", async (req, res) => {
  try {
    const log = await DailyLog.findOne({ user: req.user?.id })
      .sort({ createdAt: -1 });

    if (!log) {
      return res.status(404).json({ error: "No logs found" });
    }

    res.json(log);
  } catch (error) {
    console.error("Latest Log Error:", error);
    res.status(500).json({ error: "Failed to fetch latest log" });
  }
});

/**
 * ✅ GET WEEKLY LOGS
 */
router.get("/week", async (req, res) => {
  try {
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);

    const logs = await DailyLog.find({
      user: req.user?.id,
      createdAt: { $gte: lastWeek },
    }).sort({ createdAt: -1 });

    res.json(logs);
  } catch (error) {
    console.error("Weekly Logs Error:", error);
    res.status(500).json({ error: "Failed to fetch weekly logs" });
  }
});

/**
 * ✅ DELETE LOG
 */
router.delete("/:id", async (req, res) => {
  try {
    const log = await DailyLog.findOneAndDelete({
      _id: req.params.id,
      user: req.user?.id,
    });

    if (!log) {
      return res.status(404).json({ error: "Log not found" });
    }

    res.json({ message: "Log deleted successfully" });
  } catch (error) {
    console.error("Delete Log Error:", error);
    res.status(500).json({ error: "Failed to delete log" });
  }
});

export default router;