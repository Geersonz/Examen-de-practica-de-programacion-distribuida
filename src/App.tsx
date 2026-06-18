import { useState, useCallback, useRef } from 'react';
import { ExamScreen } from '@/sections/ExamScreen';
import { WelcomeScreen } from '@/sections/WelcomeScreen';
import { ResultsScreen } from '@/sections/ResultsScreen';
import { HistoryScreen } from '@/sections/HistoryScreen';
import { ReviewScreen } from '@/sections/ReviewScreen';
import { useExam } from '@/hooks/useExam';
import { useExamHistory } from '@/hooks/useExamHistory';
import type { ExamConfig, ExamScreen as ExamScreenType, ExamResult } from '@/types/exam';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

const defaultConfig: ExamConfig = {
  questionCount: 20,
  timeLimit: 60,
  selectedUnits: [1, 2, 3, 4],
};

function App() {
  const [screen, setScreen] = useState<ExamScreenType>('welcome');
  const [config, setConfig] = useState<ExamConfig>(defaultConfig);
  const [reviewResult, setReviewResult] = useState<ExamResult | null>(null);
  const { history, saveResult, clearHistory, deleteResult, getAverageScore, getBestScore, getTotalExams } = useExamHistory();
  
  const exam = useExam(config);
  const hasSaved = useRef(false);

  const handleStartExam = useCallback((newConfig: ExamConfig) => {
    setConfig(newConfig);
    setScreen('exam');
    hasSaved.current = false;
    // Small delay to ensure config is updated before starting
    setTimeout(() => {
      exam.startExam();
    }, 0);
  }, [exam]);

  const handleFinishExam = useCallback(() => {
    exam.finishExam();
    
    // Save result only once
    if (!hasSaved.current) {
      hasSaved.current = true;
      const result: ExamResult = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        score: exam.stats.correct,
        totalQuestions: exam.questions.length,
        correctAnswers: exam.stats.correct,
        incorrectAnswers: exam.stats.incorrect,
        unanswered: exam.stats.unanswered,
        timeSpent: exam.timeSpent,
        answers: exam.answers,
        questions: exam.questions,
      };
      saveResult(result);
      
      const score = Math.round((result.correctAnswers / result.totalQuestions) * 100);
      if (score >= 80) {
        toast.success(`¡Excelente! Obtuviste ${score}%`, { description: 'Sigue así!' });
      } else if (score >= 60) {
        toast.success(`¡Aprobado! ${score}%`, { description: 'Buen trabajo' });
      } else {
        toast.error(`Necesitas practicar más: ${score}%`, { description: 'No te rindas' });
      }
    }
    
    setScreen('results');
  }, [exam, saveResult]);

  const handleGoHome = useCallback(() => {
    setScreen('welcome');
    hasSaved.current = false;
  }, []);

  const handleViewHistory = useCallback(() => {
    setScreen('history');
  }, []);

  const handleReview = useCallback(() => {
    setScreen('review');
  }, []);

  const handleViewResult = useCallback((result: ExamResult) => {
    setReviewResult(result);
    setScreen('review');
  }, []);

  const handleNewExam = useCallback(() => {
    setScreen('welcome');
    hasSaved.current = false;
  }, []);

  // Show result review
  if (screen === 'review' && reviewResult) {
    return (
      <>
        <ReviewScreen
          questions={reviewResult.questions}
          answers={reviewResult.answers}
          onGoHome={handleGoHome}
          onNewExam={handleNewExam}
        />
        <Toaster />
      </>
    );
  }

  // Show current exam review
  if (screen === 'review') {
    return (
      <>
        <ReviewScreen
          questions={exam.questions}
          answers={exam.answers}
          onGoHome={handleGoHome}
          onNewExam={handleNewExam}
        />
        <Toaster />
      </>
    );
  }

  if (screen === 'results') {
    return (
      <>
        <ResultsScreen
          questions={exam.questions}
          answers={exam.answers}
          timeSpent={exam.timeSpent}
          onGoHome={handleGoHome}
          onReview={handleReview}
          onNewExam={handleNewExam}
        />
        <Toaster />
      </>
    );
  }

  if (screen === 'exam') {
    return (
      <>
        <ExamScreen
          questions={exam.questions}
          answers={exam.answers}
          currentIndex={exam.currentIndex}
          currentQuestion={exam.currentQuestion}
          timeRemaining={exam.timeRemaining}
          stats={exam.stats}
          onSelectAnswer={exam.selectAnswer}
          onGoToQuestion={exam.goToQuestion}
          onNext={exam.nextQuestion}
          onPrev={exam.prevQuestion}
          onFinish={handleFinishExam}
        />
        <Toaster />
      </>
    );
  }

  if (screen === 'history') {
    return (
      <>
        <HistoryScreen
          history={history}
          onGoHome={handleGoHome}
          onViewResult={handleViewResult}
          onDeleteResult={deleteResult}
          onClearHistory={clearHistory}
        />
        <Toaster />
      </>
    );
  }

  // Welcome screen
  return (
    <>
      <WelcomeScreen
        onStartExam={handleStartExam}
        onViewHistory={handleViewHistory}
        totalExams={getTotalExams()}
        averageScore={getAverageScore()}
        bestScore={getBestScore()}
      />
      <Toaster />
    </>
  );
}

export default App;
