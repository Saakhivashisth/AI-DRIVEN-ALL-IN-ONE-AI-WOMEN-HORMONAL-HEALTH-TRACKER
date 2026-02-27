import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    avatar: {
      type: String,
      default: "",
    },

    // 🔥 Health Personalization

    conditionLens: {
      type: String,
      enum: ["PCOS", "Thyroid", "Irregular Cycle", "General Wellness"],
      default: "General Wellness",
    },

    averageCycleLength: {
      type: Number,
      default: 28,
    },

    reminderEnabled: {
      type: Boolean,
      default: true,
    },

    weeklyGoal: {
      type: String,
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
