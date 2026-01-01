import { GoogleGenAI, Type } from "@google/genai";
import { VocabType, NewVocabEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeWord = async (word: string): Promise<NewVocabEntry> => {
  const prompt = `
    Analyze the English word "${word}" for a vocabulary learning journal.
    
    1. Determine if it is typically "Active" vocabulary (essential, frequent everyday use) or "Passive" vocabulary (rare, literary, specific context, archaic, or formal).
    2. Provide a simple, clear, and concise "Definition" in English suitable for a learner.
    3. Provide a "Reason" for the Active/Passive classification.
    4. Provide 2-3 common "Phrases" or sentences where this word is used, along with their meaning/paraphrase.
    5. Provide a "Note" about its usage (e.g., is it metaphorical? specific to a region? formal?).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert linguist and English teacher helping a student organize their vocabulary journal.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            definition: { type: Type.STRING },
            type: { type: Type.STRING, enum: [VocabType.ACTIVE, VocabType.PASSIVE] },
            reason: { type: Type.STRING },
            phrases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  meaning: { type: Type.STRING },
                },
                required: ["text", "meaning"]
              }
            },
            note: { type: Type.STRING }
          },
          required: ["word", "definition", "type", "reason", "phrases", "note"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    const data = JSON.parse(jsonStr);

    return {
      word: data.word,
      definition: data.definition,
      type: data.type as VocabType,
      reason: data.reason,
      phrases: data.phrases,
      note: data.note
    };
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    throw new Error("Failed to analyze word. Please check your API key and try again.");
  }
};