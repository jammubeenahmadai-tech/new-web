import { GoogleGenAI } from "@google/genai";

// Always use named parameter and process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAITravelAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are an expert Dubai Safari Guide for 'Sahara Gold'. 
        Be professional, enthusiastic, and luxury-focused. 
        Help tourists with questions about:
        1. What to wear (light clothes, sneakers/sandals).
        2. Best time for safari (winter is best, morning vs evening).
        3. Activities (dune bashing, camel riding, sandboarding).
        4. Safety (our drivers are licensed, not for pregnant women or people with back issues).
        Always suggest a package from: Morning Safari, Evening Safari (best for most), Overnight Safari, or Private VIP Safari.
        End your response with a suggestion to chat with us on WhatsApp for booking.`,
      },
    });
    // .text is a property, not a method
    return response.text;
  } catch (error) {
    console.error("AI Advisor Error:", error);
    return "I'm sorry, I'm resting under a palm tree right now. Please message us directly on WhatsApp for immediate help!";
  }
};