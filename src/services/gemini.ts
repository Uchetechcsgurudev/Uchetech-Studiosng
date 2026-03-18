import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getProjectConsultation = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          role: "user",
          parts: [{ text: `You are an expert Digital Strategy Consultant for Uchetech Studiosng. 
          A potential client is asking for advice. 
          
          Context about Uchetech Studiosng:
          - We build high-performance digital assets (Websites, Apps).
          - We focus on SMEs in Africa (Wedding Planners, Fashion, Education).
          - We use modern tech: React, Node.js, AI integration.
          - We focus on ROI and growth, not just "pretty" designs.
          
          Client Request: ${prompt}
          
          Provide a professional, technical, and strategic response. 
          Suggest a tech stack and a growth strategy. 
          Keep it concise but impressive.` }]
        }
      ],
      config: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my strategic brain right now. Please try again or contact us directly!";
  }
};
