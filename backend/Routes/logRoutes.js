import express from "express";
import DailyLog from "../Models/DailyLog.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all logs for logged-in user (latest first)
router.get("/", protect, async (req, res) => {
  try {
    const logs = await DailyLog.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(logs);
  } catch (error) {
    console.error("Fetch logs error:", error);
    res.status(500).json({ message: "Failed to fetch logs" });
  }
});

export default router;