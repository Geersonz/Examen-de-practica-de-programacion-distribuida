import { useState, useCallback, useEffect } from 'react';
import type { ExamResult } from '@/types/exam';

const STORAGE_KEY = 'icfes_exam_history';

export function useExamHistory() {
  const [history, setHistory] = useState<ExamResult[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Parse date strings back to proper format
        const results = parsed.map((r: any) => ({
          ...r,
          date: r.date,
        }));
        setHistory(results);
      }
    } catch (e) {
      console.error('Error loading history:', e);
    }
    setIsLoaded(true);
  }, []);

  const saveResult = useCallback((result: ExamResult) => {
    setHistory(prev => {
      const updated = [result, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Error saving history:', e);
      }
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const deleteResult = useCallback((id: string) => {
    setHistory(prev => {
      const updated = prev.filter(r => r.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const getAverageScore = useCallback(() => {
    if (history.length === 0) return 0;
    const total = history.reduce((sum, r) => sum + (r.score / r.totalQuestions) * 100, 0);
    return Math.round(total / history.length);
  }, [history]);

  const getBestScore = useCallback(() => {
    if (history.length === 0) return 0;
    return Math.round(
      Math.max(...history.map(r => (r.score / r.totalQuestions) * 100))
    );
  }, [history]);

  const getTotalExams = useCallback(() => history.length, [history]);

  return {
    history,
    isLoaded,
    saveResult,
    clearHistory,
    deleteResult,
    getAverageScore,
    getBestScore,
    getTotalExams,
  };
}
