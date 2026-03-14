import { GoogleGenAI, Type } from "@google/genai";
import { InterviewInputs, InterviewQuestion, MockFeedback } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateInterviewQuestions(inputs: InterviewInputs): Promise<InterviewQuestion[]> {
  const prompt = `Generate 10 tailored interview questions for the following role:
    Job Title: ${inputs.jobTitle}
    Industry: ${inputs.industry}
    Experience Level: ${inputs.experienceLevel}
    Generation Context: ${inputs.generation}
    Interview Type: ${inputs.interviewType}

    Each question must include:
    0. A unique identifier (id)
    1. The question itself
    2. Why it's asked (purpose)
    3. A sample strong answer
    4. Difficulty level (Easy, Medium, or Hard)
    5. Question type (Situational, Behavioral, Technical, or Motivational)

    Ensure the language is appropriate for the experience level and generation.`;

  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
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

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return [];
  }
}

export async function getMockFeedback(
  question: string,
  answer: string,
  inputs: InterviewInputs
): Promise<MockFeedback> {
  const prompt = `Act as an expert interviewer for a ${inputs.experienceLevel} level ${inputs.jobTitle} role in the ${inputs.industry} industry.
    The candidate was asked: "${question}"
    The candidate answered: "${answer}"

    Provide feedback in JSON format:
    - score: A number from 1 to 10
    - feedback: A concise evaluation of the answer
    - improvementTips: A list of 3 specific tips to improve the answer`;

  const response = await ai.models.generateContent({
    model: "gemini-1.5-flash",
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

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse feedback response", e);
    return { score: 0, feedback: "Error generating feedback", improvementTips: [] };
  }
}
