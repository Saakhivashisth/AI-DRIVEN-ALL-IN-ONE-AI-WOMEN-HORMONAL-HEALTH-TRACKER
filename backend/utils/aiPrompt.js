import mongoose from "mongoose";

const dailyLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    rating: {
      type: Number,
      min: 0,
      max: 10,
    },

    feedback: [
      {
        type: String,
        trim: true,
      },
    ],

    aiMessage: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("DailyLog", dailyLogSchema);