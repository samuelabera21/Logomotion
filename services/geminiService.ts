import { GoogleGenAI } from "@google/genai";
import { GeneratedImage } from "../types";
import { IMAGEN_MODEL } from "../constants";

/**
 * Initializes the GenAI client.
 */
const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing from process.env");
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

export const generateLogoImage = async (prompt: string): Promise<GeneratedImage> => {
  const ai = getAiClient();
  
  // Enhanced prompt to ensure logo-like qualities if the user is vague
  const enhancedPrompt = `A professional, high-quality company logo design. ${prompt}. Vector art style, clean lines, centered composition, solid background, minimalist, 4k resolution.`;

  try {
    const response = await ai.models.generateImages({
      model: IMAGEN_MODEL,
      prompt: enhancedPrompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    const image = response.generatedImages?.[0]?.image;

    if (!image || !image.imageBytes) {
      throw new Error("No image generated");
    }

    return {
      base64: image.imageBytes,
      mimeType: 'image/jpeg',
      prompt: prompt
    };
  } catch (error) {
    console.error("Error generating logo:", error);
    throw error;
  }
};