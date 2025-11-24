import { GoogleGenAI } from "@google/genai";
import { GeminiModel } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generate3DImage = async (prompt: string): Promise<string | null> => {
  try {
    // Optimized prompt for "Gamified 3D Character" aesthetics
    const refinedPrompt = `front view 3d character design of ${prompt}, stylized video game asset, mobile game art style like supercell or nintendo, unity 3d engine render, cute stylized proportions, vibrant colors, clay material finish, soft studio lighting, ambient occlusion, clean white background, 4k resolution, high quality character concept art`;
    
    const response = await ai.models.generateContent({
      model: GeminiModel.FLASH_IMAGE,
      contents: {
        parts: [{ text: refinedPrompt }],
      },
    });

    // Check for inline data (image)
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
           return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};