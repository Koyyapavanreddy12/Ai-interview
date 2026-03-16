import type { Context } from '@netlify/functions';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({});

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { question, answer, inputs } = await req.json();

    const prompt = `Act as an expert interviewer for a ${inputs.experienceLevel} level ${inputs.jobTitle} role in the ${inputs.industry} industry.
    The candidate was asked: "${question}"
    The candidate answered: "${answer}"

    Provide feedback in JSON format:
    - score: A number from 1 to 10
    - feedback: A concise evaluation of the answer
    - improvementTips: A list of 3 specific tips to improve the answer`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            improvementTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["score", "feedback", "improvementTips"]
        }
      }
    });

    return new Response(response.text, {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error generating feedback:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate feedback' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

export const config = {
  path: '/api/getMockFeedback'
};
