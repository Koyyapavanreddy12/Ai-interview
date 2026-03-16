export type ExperienceLevel = 'Entry' | 'Mid' | 'Senior' | 'Executive';
export type InterviewType = 'Behavioral' | 'Technical' | 'HR' | 'Leadership' | 'Mixed';
export type Generation = 'Gen Z' | 'Millennial' | 'Gen X' | 'Baby Boomer' | 'Not Specified';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface InterviewQuestion {
  id: string;
  question: string;
  purpose: string;
  sampleAnswer: string;
  difficulty: Difficulty;
  type: string;
}

export interface InterviewInputs {
  jobTitle: string;
  industry: string;
  experienceLevel: ExperienceLevel;
  generation: Generation;
  interviewType: InterviewType;
}

export interface MockFeedback {
  score: number;
  feedback: string;
  improvementTips: string[];
}
