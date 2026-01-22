
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function verifyPVC(pvcImageBase64: string): Promise<any> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: pvcImageBase64
          }
        },
        {
          text: "Extract the Voter Identification Number (VIN), Full Name, and State of Registration from this Nigerian PVC. Return as JSON."
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          voterId: { type: Type.STRING },
          fullName: { type: Type.STRING },
          state: { type: Type.STRING },
          confidenceScore: { type: Type.NUMBER }
        },
        required: ["voterId", "fullName", "state"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function verifyBiometrics(selfieBase64: string, pvcImageBase64: string): Promise<boolean> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: pvcImageBase64 } },
        { inlineData: { mimeType: 'image/jpeg', data: selfieBase64 } },
        { text: "Compare the person in the selfie with the photo on the PVC. Are they likely the same person? Respond with 'Match' or 'No Match' and a brief explanation." }
      ]
    }
  });

  return response.text.toLowerCase().includes('match');
}

export async function getVoterAssistantResponse(query: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: query,
    config: {
      systemInstruction: "You are NaijaVote Assistant, an expert on Nigerian electoral processes. Help users understand how to vote, verify their PVC, and find polling units. Be professional, patriotic, and encouraging."
    }
  });
  return response.text;
}
