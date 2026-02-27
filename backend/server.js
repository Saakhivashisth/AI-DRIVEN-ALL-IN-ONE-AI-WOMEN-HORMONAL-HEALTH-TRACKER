import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import analyzeRoute from "./Routes/analyzeRoute.js";
import connectDB from "./Config/db.js";
import dailyLogRoutes from "./Routes/dailyLogRoutes.js";
import authRoute from "./Routes/AuthRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/analyze", analyzeRoute);
app.use("/api/logs", dailyLogRoutes);
app.use("/api/auth", authRoute);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    console.log("Environment ready");
    console.log("Google API key loaded:", !!process.env.GOOGLE_API_KEY);

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error.message);
  }
};

startServer();