import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const testAI = async () => {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_API_KEY,
    });
    const prompt = "Say hi";
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    console.log("SUCCESS:", response.text);
  } catch (err) {
    console.error("FAIL:", err.message);
  }
};

testAI();
