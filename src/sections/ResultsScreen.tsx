import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Trophy, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Clock,
  RotateCcw,
  Eye,
  Home
} from 'lucide-react';
import type { Question, ExamAnswer } from '@/types/exam';
import { unitNames } from '@/data/questions';

interface ResultsScreenProps {
  questions: Question[];
  answers: ExamAnswer[];
  timeSpent: number;
  onGoHome: () => void;
  onReview: () => void;
  onNewExam: () => void;
}

export function ResultsScreen({ questions, answers, timeSpent, onGoHome, onReview, onNewExam }: ResultsScreenProps) {
  const total = questions.length;
  const correct = questions.filter((q, i) => answers[i]?.selectedOption === q.correctAnswer).length;
  const incorrect = questions.filter((q, i) => answers[i]?.selectedOption !== null && answers[i]?.selectedOption !== q.correctAnswer).length;
  const unanswered = questions.filter((_, i) => answers[i]?.selectedOption === null).length;
  const score = Math.round((correct / total) * 100);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getScoreLevel = () => {
    if (score >= 80) return { label: 'Excelente', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
    if (score >= 60) return { label: 'Aprobado', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' };
    if (score >= 40) return { label: 'Necesitas practicar', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
    return { label: 'Requiere estudio', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
  };

  const level = getScoreLevel();

  // Stats by unit
  const unitStats = [1, 2, 3, 4].map(unit => {
    const unitQuestions = questions.filter(q => q.unit === unit);
    const unitCorrect = unitQuestions.filter(uq => {
      const idx = questions.indexOf(uq);
      return answers[idx]?.selectedOption === uq.correctAnswer;
    }).length;
    return { unit, total: unitQuestions.length, correct: unitCorrect };
  }).filter(u => u.total > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-900">Resultados del Examen</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock className="w-4 h-4" />
            {formatTime(timeSpent)}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Score Card */}
        <Card className={`mb-6 border-2 ${level.border} ${level.bg}`}>
          <CardContent className="p-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-lg mb-4">
                <span className={`text-4xl font-bold ${level.color}`}>{score}%</span>
              </div>
              <h2 className={`text-2xl font-bold ${level.color} mb-1`}>{level.label}</h2>
              <p className="text-slate-600">
                {correct} correctas de {total} preguntas
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-3 bg-white rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span className="text-2xl font-bold text-emerald-600">{correct}</span>
                </div>
                <p className="text-xs text-slate-500">Correctas</p>
              </div>
              <div className="text-center p-3 bg-white rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <XCircle className="w-4 h-4 text-red-500" />
                  <span className="text-2xl font-bold text-red-600">{incorrect}</span>
                </div>
                <p className="text-xs text-slate-500">Incorrectas</p>
              </div>
              <div className="text-center p-3 bg-white rounded-xl">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <HelpCircle className="w-4 h-4 text-amber-500" />
                  <span className="text-2xl font-bold text-amber-600">{unanswered}</span>
                </div>
                <p className="text-xs text-slate-500">Sin responder</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Unit Performance */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                Desempeño por Unidad
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {unitStats.map(({ unit, total, correct }) => {
                const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
                return (
                  <div key={unit}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-700">{unitNames[unit]}</span>
                      <span className="text-sm font-medium text-slate-900">{correct}/{total} ({pct}%)</span>
                    </div>
                    <Progress 
                      value={pct} 
                      className="h-2"
                    />
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Acciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                onClick={onReview}
                variant="outline" 
                className="w-full justify-start gap-2 h-12"
              >
                <Eye className="w-4 h-4" />
                Revisar respuestas
                <Badge variant="secondary" className="ml-auto">{total}</Badge>
              </Button>
              <Button 
                onClick={onNewExam}
                className="w-full justify-start gap-2 h-12 bg-blue-600 hover:bg-blue-700"
              >
                <RotateCcw className="w-4 h-4" />
                Nuevo examen
              </Button>
              <Button 
                onClick={onGoHome}
                variant="outline" 
                className="w-full justify-start gap-2 h-12"
              >
                <Home className="w-4 h-4" />
                Volver al inicio
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
