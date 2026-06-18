export interface Question {
  id: number;
  unit: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ExamAnswer {
  questionId: number;
  selectedOption: number | null;
}

export interface ExamResult {
  id: string;
  date: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  timeSpent: number;
  answers: ExamAnswer[];
  questions: Question[];
}

export type ExamScreen = 'welcome' | 'exam' | 'results' | 'history' | 'review';

export interface ExamConfig {
  questionCount: number;
  timeLimit: number;
  selectedUnits: number[];
}
