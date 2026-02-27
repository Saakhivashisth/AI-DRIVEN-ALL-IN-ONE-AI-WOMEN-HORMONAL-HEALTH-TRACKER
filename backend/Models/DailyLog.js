import mongoose from "mongoose";

const dailyLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    conditionLens: {
      type: String,
    },
    morning: {
      type: String,
      trim: true,
    },
    breakfast: {
      type: String,
      trim: true,
    },
    lunch: {
      type: String,
      trim: true,
    },
    snacks: {
      type: String,
      trim: true,
    },
    dinner: {
      type: String,
      trim: true,
    },
    workout: {
      type: String,
      trim: true,
    },
    steps: {
      type: Number,
      default: 0,
    },
    mood: {
      type: String,
      trim: true,
    },
    sleepHours: {
      type: Number,
    },
    notes: {
      type: String,
      trim: true,
    },
    aiAnalysis: {
      type: Object, // Changed from String to Object to flexibly store the AI JSON response
    },
  },
  { timestamps: true },
);

export default mongoose.model("DailyLog", dailyLogSchema);
