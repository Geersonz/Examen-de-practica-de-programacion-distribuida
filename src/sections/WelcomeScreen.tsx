import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Clock, 
  Shuffle, 
  Trophy, 
  History, 
  ChevronRight,
  GraduationCap,
  CheckCircle2,
  BarChart3,
  Layers
} from 'lucide-react';
import type { ExamConfig } from '@/types/exam';
import { unitNames } from '@/data/questions';

interface WelcomeScreenProps {
  onStartExam: (config: ExamConfig) => void;
  onViewHistory: () => void;
  totalExams: number;
  averageScore: number;
  bestScore: number;
}

export function WelcomeScreen({ onStartExam, onViewHistory, totalExams, averageScore, bestScore }: WelcomeScreenProps) {
  const [selectedUnits, setSelectedUnits] = useState<number[]>([1, 2, 3, 4]);
  const [questionCount, setQuestionCount] = useState(20);
  const [timeLimit, setTimeLimit] = useState(60);

  const toggleUnit = (unit: number) => {
    setSelectedUnits(prev => 
      prev.includes(unit) 
        ? prev.filter(u => u !== unit)
        : [...prev, unit]
    );
  };

  const handleStart = () => {
    if (selectedUnits.length === 0) return;
    onStartExam({ questionCount, timeLimit, selectedUnits });
  };

  const presets = [
    { label: '20 preguntas', count: 20, time: 60 },
    { label: '30 preguntas', count: 30, time: 90 },
    { label: '40 preguntas', count: 40, time: 120 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Simulacro ICFES</h1>
              <p className="text-xs text-slate-500">Programación Distribuida</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onViewHistory} className="gap-2">
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">Historial</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Stats */}
        {totalExams > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            <Card className="bg-white/80 backdrop-blur border-blue-100">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{totalExams}</p>
                  <p className="text-xs text-slate-500">Exámenes realizados</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur border-emerald-100">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{averageScore}%</p>
                  <p className="text-xs text-slate-500">Promedio general</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur border-amber-100">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">{bestScore}%</p>
                  <p className="text-xs text-slate-500">Mejor puntaje</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Config Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Units Selection */}
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Layers className="w-5 h-5 text-blue-600" />
                  Seleccionar Unidades
                </CardTitle>
                <CardDescription>Elige las unidades que deseas incluir en tu examen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[1, 2, 3, 4].map(unit => (
                  <div 
                    key={unit}
                    onClick={() => toggleUnit(unit)}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedUnits.includes(unit) 
                        ? 'border-blue-300 bg-blue-50 shadow-sm' 
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <Checkbox 
                      checked={selectedUnits.includes(unit)} 
                      onCheckedChange={() => toggleUnit(unit)}
                      className="pointer-events-none"
                    />
                    <div className="flex-1">
                      <p className={`font-medium ${selectedUnits.includes(unit) ? 'text-blue-900' : 'text-slate-700'}`}>
                        {unitNames[unit]}
                      </p>
                    </div>
                    {selectedUnits.includes(unit) && (
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        Seleccionada
                      </Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Exam Settings */}
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Configuración del Examen
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Question count presets */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-3 block">
                    Número de preguntas
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {presets.map(preset => (
                      <Button
                        key={preset.count}
                        variant={questionCount === preset.count ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => { setQuestionCount(preset.count); setTimeLimit(preset.time); }}
                        className="flex-1"
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Time limit */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-3 block">
                    Tiempo límite
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: '30 min', min: 30 },
                      { label: '45 min', min: 45 },
                      { label: '60 min', min: 60 },
                      { label: '90 min', min: 90 },
                      { label: 'Sin límite', min: 0 },
                    ].map(opt => (
                      <Button
                        key={opt.min}
                        variant={timeLimit === opt.min ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setTimeLimit(opt.min)}
                        className="flex-1"
                      >
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Start Card */}
            <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-md">
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
                    <GraduationCap className="w-9 h-9 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 mb-1">Iniciar Examen</h2>
                  <p className="text-sm text-slate-600">
                    {questionCount} preguntas · {timeLimit === 0 ? 'Sin límite' : `${timeLimit} min`}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Shuffle className="w-4 h-4 text-blue-600" />
                    <span>Preguntas aleatorias de {selectedUnits.length} unidad(es)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>{timeLimit === 0 ? 'Sin límite de tiempo' : `Tiempo límite: ${timeLimit} min`}</span>
                  </div>
                </div>

                <Button 
                  onClick={handleStart}
                  disabled={selectedUnits.length === 0}
                  className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200"
                  size="lg"
                >
                  Comenzar Examen
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Info Card */}
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-700">
                  Información del Examen
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <BookOpen className="w-4 h-4 mt-0.5 text-slate-400" />
                  <span>Banco de 72 preguntas de las 4 unidades del curso</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <Shuffle className="w-4 h-4 mt-0.5 text-slate-400" />
                  <span>Cada examen selecciona preguntas al azar</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <Trophy className="w-4 h-4 mt-0.5 text-slate-400" />
                  <span>Resultados detallados con explicaciones</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <History className="w-4 h-4 mt-0.5 text-slate-400" />
                  <span>Historial de exámenes guardado localmente</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
