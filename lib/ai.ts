import { GoogleGenAI } from "@google/genai";

// Get API key from environment (Vite uses import.meta.env, but we're using process.env from vite.config.ts)
const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || '';

if (!apiKey) {
  console.warn('GEMINI_API_KEY not found. AI features may not work. Please set it in .env.local');
}

export const ai = new GoogleGenAI({ apiKey });
