import { InterviewInputs, InterviewQuestion, MockFeedback } from "../types";

export async function generateInterviewQuestions(inputs: InterviewInputs): Promise<InterviewQuestion[]> {
  try {
    const response = await fetch('/api/generateInterviewQuestions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs })
    });
    
    if (!response.ok) {
      throw new Error('Failed to generate questions');
    }
    
    const data = await response.json();
    return data;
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
  try {
    const response = await fetch('/api/getMockFeedback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ question, answer, inputs })
    });
    
    if (!response.ok) {
      throw new Error('Failed to generate feedback');
    }
    
    const data = await response.json();
    return data;
  } catch (e) {
    console.error("Failed to parse feedback response", e);
    return { score: 0, feedback: "Error generating feedback", improvementTips: [] };
  }
}
