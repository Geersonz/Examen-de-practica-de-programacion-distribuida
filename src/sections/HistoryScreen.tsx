import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ExamResult } from '@/types/exam';
import { 
  ArrowLeft, 
  Trash2, 
  Clock, 
  Calendar,
  Trophy,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface HistoryScreenProps {
  history: ExamResult[];
  onGoHome: () => void;
  onViewResult: (result: ExamResult) => void;
  onDeleteResult: (id: string) => void;
  onClearHistory: () => void;
}

export function HistoryScreen({ history, onGoHome, onViewResult, onDeleteResult, onClearHistory }: HistoryScreenProps) {
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [resultToDelete, setResultToDelete] = useState<string | null>(null);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-CO', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (history.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onGoHome} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-lg font-bold text-slate-900">Historial de Exámenes</h1>
          </div>
        </header>
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-slate-300" />
          </div>
          <h2 className="text-xl font-semibold text-slate-700 mb-2">Sin exámenes registrados</h2>
          <p className="text-slate-500 mb-6">Completa tu primer examen para verlo aquí</p>
          <Button onClick={onGoHome} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onGoHome} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-lg font-bold text-slate-900">Historial de Exámenes</h1>
            <Badge variant="secondary">{history.length}</Badge>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowClearDialog(true)}
            className="gap-2 text-red-600 border-red-200 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            Limpiar
          </Button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-4">
        {history.map((result) => {
          const score = Math.round((result.correctAnswers / result.totalQuestions) * 100);
          const scoreColor = score >= 60 ? 'text-emerald-600' : score >= 40 ? 'text-amber-600' : 'text-red-600';
          const scoreBg = score >= 60 ? 'bg-emerald-50' : score >= 40 ? 'bg-amber-50' : 'bg-red-50';

          return (
            <Card key={result.id} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  {/* Score Circle */}
                  <div className={`flex-shrink-0 w-14 h-14 rounded-full ${scoreBg} flex items-center justify-center`}>
                    <span className={`text-lg font-bold ${scoreColor}`}>{score}%</span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(result.date)}
                      </span>
                      <span className="text-sm text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatTime(result.timeSpent)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        {result.correctAnswers}
                      </span>
                      <span className="text-sm flex items-center gap-1">
                        <XCircle className="w-3 h-3 text-red-500" />
                        {result.incorrectAnswers}
                      </span>
                      <span className="text-sm flex items-center gap-1">
                        <HelpCircle className="w-3 h-3 text-amber-500" />
                        {result.unanswered}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onViewResult(result)}
                      className="gap-1"
                    >
                      <Eye className="w-3 h-3" />
                      Ver
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setResultToDelete(result.id)}
                      className="text-red-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </main>

      {/* Clear History Dialog */}
      <Dialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Limpiar historial
            </DialogTitle>
            <DialogDescription>
              Esta acción eliminará todos los resultados de exámenes guardados. No se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowClearDialog(false)}>
              Cancelar
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => { onClearHistory(); setShowClearDialog(false); }}
            >
              Eliminar todo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Single Result Dialog */}
      <Dialog open={!!resultToDelete} onOpenChange={() => setResultToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar resultado</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas eliminar este resultado?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setResultToDelete(null)}>
              Cancelar
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => { 
                if (resultToDelete) onDeleteResult(resultToDelete); 
                setResultToDelete(null); 
              }}
            >
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
