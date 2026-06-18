import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Flag,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import type { Question, ExamAnswer } from '@/types/exam';
import { unitNames } from '@/data/questions';
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface ExamScreenProps {
  questions: Question[];
  answers: ExamAnswer[];
  currentIndex: number;
  currentQuestion: Question | undefined;
  timeRemaining: number;
  stats: {
    total: number;
    answered: number;
    unanswered: number;
    correct: number;
    incorrect: number;
  };
  onSelectAnswer: (optionIndex: number) => void;
  onGoToQuestion: (index: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onFinish: () => void;
}

export function ExamScreen({
  questions,
  answers,
  currentIndex,
  currentQuestion,
  timeRemaining,
  stats,
  onSelectAnswer,
  onGoToQuestion,
  onNext,
  onPrev,
  onFinish,
}: ExamScreenProps) {
  const [showFinishDialog, setShowFinishDialog] = useState(false);
  const [showNavigator, setShowNavigator] = useState(false);
  const optionLabels = ['A', 'B', 'C', 'D'];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isTimeLow = timeRemaining > 0 && timeRemaining < 300; // less than 5 minutes
  const isTimeCritical = timeRemaining > 0 && timeRemaining < 60; // less than 1 minute

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        const idx = parseInt(e.key) - 1;
        if (currentQuestion && idx < currentQuestion.options.length) {
          onSelectAnswer(idx);
        }
      } else if (e.key === 'ArrowRight') {
        onNext();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentQuestion, onSelectAnswer, onNext, onPrev]);

  if (!currentQuestion) return null;

  const currentAnswer = answers[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const maxOptionLength = currentQuestion ? Math.max(...currentQuestion.options.map(option => option.length)) : 0;
  const padOptionText = (option: string) => option.padEnd(maxOptionLength, '\u00A0');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="font-mono text-sm">
                {currentIndex + 1} / {questions.length}
              </Badge>
              <span className="text-xs text-slate-500 hidden sm:inline">
                {unitNames[currentQuestion.unit]}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {timeRemaining > 0 && (
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-medium ${
                  isTimeCritical ? 'bg-red-100 text-red-700 animate-pulse' :
                  isTimeLow ? 'bg-amber-100 text-amber-700' :
                  'bg-slate-100 text-slate-700'
                }`}>
                  <Clock className="w-4 h-4" />
                  {formatTime(timeRemaining)}
                </div>
              )}
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowNavigator(true)}
                className="gap-1"
              >
                <Flag className="w-4 h-4" />
                <span className="hidden sm:inline">Navegar</span>
              </Button>
            </div>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Question */}
          <div className="lg:col-span-3">
            <Card className="shadow-sm border-slate-200">
              <CardContent className="p-6">
                {/* Question Header */}
                <div className="flex items-start gap-3 mb-6">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    {currentIndex + 1}
                  </span>
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      Unidad {currentQuestion.unit}
                    </Badge>
                    <h2 className="text-lg font-medium text-slate-900 leading-relaxed">
                      {currentQuestion.question}
                    </h2>
                  </div>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = currentAnswer?.selectedOption === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => onSelectAnswer(idx)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50 shadow-sm' 
                            : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${
                          isSelected 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {optionLabels[idx]}
                        </span>
                        <span className={`text-sm leading-relaxed pt-1 ${
                          isSelected ? 'text-blue-900' : 'text-slate-700'
                        }`}>
                          {padOptionText(option)}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-5 h-5 text-blue-600 ml-auto flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Keyboard hint */}
                <p className="text-xs text-slate-400 mt-4 text-center">
                  Puedes usar las teclas 1-4 para seleccionar respuestas y las flechas para navegar
                </p>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="outline"
                onClick={onPrev}
                disabled={currentIndex === 0}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </Button>

              {currentIndex === questions.length - 1 ? (
                <Button
                  onClick={() => setShowFinishDialog(true)}
                  className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                >
                  Finalizar Examen
                  <CheckCircle2 className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={onNext}
                  className="gap-2"
                >
                  Siguiente
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Sidebar - Question Navigator */}
          <div className="hidden lg:block">
            <Card className="shadow-sm border-slate-200 sticky top-24">
              <CardContent className="p-4">
                <h3 className="font-medium text-slate-900 mb-3 text-sm">Progreso</h3>
                <div className="grid grid-cols-5 gap-1.5">
                  {questions.map((q, idx) => {
                    const answer = answers[idx];
                    const isCurrent = idx === currentIndex;
                    const isAnswered = answer?.selectedOption !== null;
                    return (
                      <button
                        key={q.id}
                        onClick={() => onGoToQuestion(idx)}
                        className={`w-full aspect-square rounded-lg text-xs font-medium flex items-center justify-center transition-all ${
                          isCurrent 
                            ? 'bg-blue-600 text-white shadow-md' 
                            : isAnswered
                              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Respondidas</span>
                    <span className="font-medium text-emerald-600">{stats.answered} / {stats.total}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Pendientes</span>
                    <span className="font-medium text-amber-600">{stats.unanswered}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFinishDialog(true)}
                  className="w-full mt-4 text-red-600 border-red-200 hover:bg-red-50"
                >
                  Finalizar
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Finish Dialog */}
      <Dialog open={showFinishDialog} onOpenChange={setShowFinishDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Finalizar Examen
            </DialogTitle>
            <DialogDescription>
              Estás a punto de finalizar el examen. Revisa tu progreso antes de continuar.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-3">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm text-slate-600">Total de preguntas</span>
              <span className="font-medium">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
              <span className="text-sm text-emerald-700">Respondidas</span>
              <span className="font-medium text-emerald-700">{stats.answered}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <span className="text-sm text-amber-700">Sin responder</span>
              <span className="font-medium text-amber-700">{stats.unanswered}</span>
            </div>
            {stats.unanswered > 0 && (
              <p className="text-xs text-amber-600 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Tienes {stats.unanswered} pregunta(s) sin responder
              </p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowFinishDialog(false)}>
              Seguir respondiendo
            </Button>
            <Button onClick={onFinish} className="bg-emerald-600 hover:bg-emerald-700 gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Confirmar y finalizar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mobile Navigator Dialog */}
      <Dialog open={showNavigator} onOpenChange={setShowNavigator}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Navegación</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-5 gap-2 py-4">
            {questions.map((q, idx) => {
              const answer = answers[idx];
              const isCurrent = idx === currentIndex;
              const isAnswered = answer?.selectedOption !== null;
              return (
                <button
                  key={q.id}
                  onClick={() => { onGoToQuestion(idx); setShowNavigator(false); }}
                  className={`w-full aspect-square rounded-lg text-sm font-medium flex items-center justify-center transition-all ${
                    isCurrent 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : isAnswered
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {isAnswered ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
