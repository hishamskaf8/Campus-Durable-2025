
import { GoogleGenAI, Type } from "@google/genai";
import { WasteAnalysis } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeWaste(imageData: string, lang: 'ar' | 'fr'): Promise<WasteAnalysis> {
  const prompt = `Identify the waste object in this image. Categorize it as (Paper, Plastic, Metal, Glass, or Organic). Provide specific instructions on how to recycle it properly. Respond in ${lang === 'ar' ? 'Arabic' : 'French'}.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          { inlineData: { data: imageData.split(',')[1], mimeType: "image/jpeg" } },
          { text: prompt }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          instructions: { type: Type.STRING },
          points: { type: Type.NUMBER }
        },
        required: ["category", "instructions", "points"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return {
      category: lang === 'ar' ? "غير معروف" : "Inconnu",
      instructions: lang === 'ar' ? "يرجى المحاولة مرة أخرى بصورة أوضح." : "Veuillez réessayer avec une image plus claire.",
      points: 0
    };
  }
}
