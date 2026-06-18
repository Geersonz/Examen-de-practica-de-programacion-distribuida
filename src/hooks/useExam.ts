import { useState, useCallback, useEffect, useRef } from 'react';
import type { Question, ExamAnswer, ExamConfig } from '@/types/exam';
import { generateRandomExam } from '@/data/questions';

export function useExam(config: ExamConfig) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<ExamAnswer[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(config.timeLimit * 60);
  const [startTime, setStartTime] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startExam = useCallback(() => {
    const examQuestions = generateRandomExam(config.questionCount, config.selectedUnits);
    setQuestions(examQuestions);
    setAnswers(examQuestions.map(q => ({ questionId: q.id, selectedOption: null })));
    setCurrentIndex(0);
    setIsStarted(true);
    setIsFinished(false);
    setTimeRemaining(config.timeLimit * 60);
    setStartTime(Date.now());
  }, [config]);

  // Timer effect
  useEffect(() => {
    if (isStarted && !isFinished) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isStarted, isFinished]);

  const selectAnswer = useCallback((optionIndex: number) => {
    setAnswers(prev => 
      prev.map((a, i) => 
        i === currentIndex ? { ...a, selectedOption: optionIndex } : a
      )
    );
  }, [currentIndex]);

  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
    }
  }, [questions.length]);

  const nextQuestion = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, questions.length]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  const finishExam = useCallback(() => {
    setIsFinished(true);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, []);

  const timeSpent = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;

  const stats = {
    total: questions.length,
    answered: answers.filter(a => a.selectedOption !== null).length,
    unanswered: answers.filter(a => a.selectedOption === null).length,
    correct: questions.filter((q, i) => answers[i]?.selectedOption === q.correctAnswer).length,
    incorrect: questions.filter((q, i) => answers[i]?.selectedOption !== null && answers[i]?.selectedOption !== q.correctAnswer).length,
  };

  return {
    questions,
    answers,
    currentIndex,
    currentQuestion: questions[currentIndex],
    isStarted,
    isFinished,
    timeRemaining,
    timeSpent,
    stats,
    startExam,
    selectAnswer,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    finishExam,
  };
}
