import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft,
  Home,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import type { Question, ExamAnswer } from '@/types/exam';
import { unitNames } from '@/data/questions';

interface ReviewScreenProps {
  questions: Question[];
  answers: ExamAnswer[];
  onGoHome: () => void;
  onNewExam: () => void;
}

export function ReviewScreen({ questions, answers, onGoHome, onNewExam }: ReviewScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const optionLabels = ['A', 'B', 'C', 'D'];

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentIndex];
  const isCorrect = currentAnswer?.selectedOption === currentQuestion.correctAnswer;
  const isUnanswered = currentAnswer?.selectedOption === null;

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentIndex(index);
    }
  };

  const nextQuestion = () => goToQuestion(currentIndex + 1);
  const prevQuestion = () => goToQuestion(currentIndex - 1);

  if (!currentQuestion) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={onGoHome} className="gap-1">
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-base font-bold text-slate-900">Revisión de Respuestas</h1>
                <p className="text-xs text-slate-500">{currentIndex + 1} / {questions.length}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge 
                variant={isCorrect ? 'default' : isUnanswered ? 'secondary' : 'destructive'}
                className={isCorrect ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' : isUnanswered ? 'bg-amber-100 text-amber-700 hover:bg-amber-100' : 'bg-red-100 text-red-700 hover:bg-red-100'}
              >
                {isCorrect ? 'Correcta' : isUnanswered ? 'Sin responder' : 'Incorrecta'}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Question Review */}
          <div className="lg:col-span-3">
            <Card className="shadow-sm border-slate-200">
              <CardContent className="p-6">
                {/* Question */}
                <div className="flex items-start gap-3 mb-6">
                  <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                    isCorrect ? 'bg-emerald-600 text-white' : isUnanswered ? 'bg-amber-500 text-white' : 'bg-red-600 text-white'
                  }`}>
                    {currentIndex + 1}
                  </span>
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {unitNames[currentQuestion.unit]}
                    </Badge>
                    <h2 className="text-lg font-medium text-slate-900 leading-relaxed">
                      {currentQuestion.question}
                    </h2>
                  </div>
                </div>

                {/* Options */}
                <div className="space-y-3 mb-6">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = currentAnswer?.selectedOption === idx;
                    const isCorrectAnswer = currentQuestion.correctAnswer === idx;

                    let optionClass = 'border-slate-200 bg-white';
                    let icon = null;

                    if (isCorrectAnswer) {
                      optionClass = 'border-emerald-500 bg-emerald-50';
                      icon = <CheckCircle2 className="w-5 h-5 text-emerald-600 ml-auto flex-shrink-0" />;
                    } else if (isSelected && !isCorrectAnswer) {
                      optionClass = 'border-red-500 bg-red-50';
                      icon = <XCircle className="w-5 h-5 text-red-600 ml-auto flex-shrink-0" />;
                    }

                    return (
                      <div
                        key={idx}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3 ${optionClass}`}
                      >
                        <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                          isCorrectAnswer ? 'bg-emerald-600 text-white' :
                          isSelected ? 'bg-red-600 text-white' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {optionLabels[idx]}
                        </span>
                        <span className={`text-sm leading-relaxed pt-1 flex-1 ${
                          isCorrectAnswer ? 'text-emerald-900' :
                          isSelected ? 'text-red-900' :
                          'text-slate-600'
                        }`}>
                          {option}
                        </span>
                        {icon}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-start gap-2">
                    <BookOpen className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-blue-900 text-sm mb-1">Explicación</h4>
                      <p className="text-sm text-blue-800 leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <Button
                variant="outline"
                onClick={prevQuestion}
                disabled={currentIndex === 0}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </Button>
              <Button
                variant="outline"
                onClick={nextQuestion}
                disabled={currentIndex === questions.length - 1}
                className="gap-2"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Sidebar Navigator */}
          <div className="hidden lg:block">
            <Card className="shadow-sm border-slate-200 sticky top-24">
              <CardContent className="p-4">
                <h3 className="font-medium text-slate-900 mb-3 text-sm">Navegación</h3>
                <div className="grid grid-cols-5 gap-1.5">
                  {questions.map((q, idx) => {
                    const answer = answers[idx];
                    const correct = answer?.selectedOption === q.correctAnswer;
                    const answered = answer?.selectedOption !== null;
                    const isCurrent = idx === currentIndex;

                    return (
                      <button
                        key={q.id}
                        onClick={() => goToQuestion(idx)}
                        className={`w-full aspect-square rounded-lg text-xs font-medium flex items-center justify-center transition-all ${
                          isCurrent 
                            ? 'ring-2 ring-blue-500 ring-offset-1' 
                            : ''
                        } ${
                          correct ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                          !answered ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                          'bg-red-100 text-red-700 border border-red-200'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <div className="w-3 h-3 bg-emerald-100 border border-emerald-200 rounded" />
                    <span>Correctas</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <div className="w-3 h-3 bg-red-100 border border-red-200 rounded" />
                    <span>Incorrectas</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <div className="w-3 h-3 bg-amber-100 border border-amber-200 rounded" />
                    <span>Sin responder</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={onNewExam}
                    className="w-full gap-2"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Nuevo examen
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={onGoHome}
                    className="w-full gap-2"
                  >
                    <Home className="w-3 h-3" />
                    Inicio
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
