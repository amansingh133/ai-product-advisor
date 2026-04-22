import { AIResponse, Product } from "../../types";
import { buildPrompt } from "../../utils/promptBuilder";
import { GoogleGenAI } from "@google/genai";

const GEMINI_ENDPOINT = "https://generative.example.com/v1/generate"; // placeholder
// const PROVIDER: "gemini" | "mock" = __DEV__ ? "mock" : "gemini";

type GenerateArgs = {
  userQuery: string;
  catalog: Product[];
  apiKey?: string;
  model?: string;
};

export async function generateRecommendations({
  userQuery,
  catalog,
  apiKey,
  model = "gemini-2.5-flash",
}: GenerateArgs): Promise<AIResponse> {
  if (!apiKey) {
    throw new Error("Missing Gemini API key");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = buildPrompt({ userQuery, catalog });
  const startTime = performance.now();
  const res = await ai.models.generateContent({
    model,
    contents: prompt,
  });
  console.log(`Gemini API response time: ${performance.now() - startTime}ms`);
  const text = res.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  const cleaned = text
    .replace(/```json/i, "")
    .replace(/```/g, "")
    .trim();

  let parsed: AIResponse;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error("Gemini returned invalid JSON: " + text);
  }

  return parsed;
}
