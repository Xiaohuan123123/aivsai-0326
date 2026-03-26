import { GoogleGenAI } from "@google/genai";

async function generateLogo() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: "A minimalist, high-quality app icon logo for 'Human Kernel'. The icon features a stylized human heart or brain core integrated with a clean digital circuit node. Colors: Teal (#4ECDC4) and Slate Gray. Modern, professional, flat design, white background, centered.",
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  let base64Image = "";
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      base64Image = part.inlineData.data;
      break;
    }
  }
  return base64Image;
}

// Since I can't run this script directly to get the value and then update files in one go 
// without a tool that executes JS and returns the value to me, 
// I will instead provide the code to generate and set it dynamically in the App.
