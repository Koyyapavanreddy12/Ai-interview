import type { Context } from '@netlify/functions';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({});

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  try {
    const { inputs } = await req.json();

    const prompt = `Generate 10 tailored interview questions for the following role:
    Job Title: ${inputs.jobTitle}
    Industry: ${inputs.industry}
    Experience Level: ${inputs.experienceLevel}
    Generation Context: ${inputs.generation}
    Interview Type: ${inputs.interviewType}

    Each question must include:
    1. The question itself
    2. Why it's asked (purpose)
    3. A sample strong answer
    4. Difficulty level (Easy, Medium, or Hard)
    5. Question type (Situational, Behavioral, Technical, or Motivational)

    Ensure the language is appropriate for the experience level and generation.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              purpose: { type: Type.STRING },
              sampleAnswer: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
              type: { type: Type.STRING }
            },
            required: ["id", "question", "purpose", "sampleAnswer", "difficulty", "type"]
          }
        }
      }
    });

    return new Response(response.text, {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error generating questions:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate questions' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

export const config = {
  path: '/api/generateInterviewQuestions'
};
