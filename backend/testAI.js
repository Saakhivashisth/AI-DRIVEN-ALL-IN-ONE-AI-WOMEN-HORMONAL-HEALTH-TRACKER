import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function test() {
  try {
    console.log("API key exists:", !!process.env.GOOGLE_API_KEY);

    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: "Say hello in one short sentence.",
    });

    console.log("AI Response:");
    console.log(response.text);

  } catch (error) {
    console.error("FULL ERROR:");
    console.error(error);
  }
}

test();