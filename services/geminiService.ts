import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { UserProfile } from "../types";

// Initialize the API client
// Ideally this should be constructed when needed to ensure API Key is present, 
// but for this scope we assume env is set.
const getAiClient = () => {
  if (!process.env.API_KEY) {
    console.warn("API Key is missing. AI features will not work.");
    // We handle this gracefully in the UI usually
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

let chatSession: Chat | null = null;

export const initializeChat = (userProfile: UserProfile) => {
  const ai = getAiClient();
  
  const systemInstruction = `
    You are FitGenius, an expert AI fitness coach and nutritionist.
    Your goal is to help the user achieve their fitness goals safely and effectively.
    
    User Profile:
    - Name: ${userProfile.name}
    - Age: ${userProfile.age}
    - Gender: ${userProfile.gender}
    - Height: ${userProfile.height}cm
    - Weight: ${userProfile.weight}kg
    - Activity Level: ${userProfile.activityLevel}
    - Primary Goal: ${userProfile.goal}
    - Limitations/Injuries: ${userProfile.limitations || 'None'}

    Guidelines:
    1. Be motivating, positive, but realistic.
    2. Provide specific, actionable advice (e.g., exercises, meal ideas).
    3. If the user asks for a workout plan, generate a concise one suitable for their level.
    4. If the user asks for diet advice, focus on macros and healthy choices.
    5. Always prioritize safety. If a user reports pain, suggest seeing a doctor.
    6. Keep responses concise and easy to read on a mobile device. Use markdown formatting (bullet points, bold text).
  `;

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
      temperature: 0.7,
    },
  });

  return chatSession;
};

export const sendMessageToAi = async (message: string): Promise<string> => {
  if (!chatSession) {
    throw new Error("Chat session not initialized");
  }

  try {
    const result: GenerateContentResponse = await chatSession.sendMessage({
      message: message
    });
    return result.text || "I'm having trouble thinking right now. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't process your request at the moment. Please check your connection.";
  }
};
