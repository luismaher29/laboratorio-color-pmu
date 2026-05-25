import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { quizModules, type QuizModule } from './data/quizData';

type View = 'home' | 'modules' | 'quiz' | 'result' | 'progress' | 'complete';

type ModuleProgress = {
  answered: number;
  score: number;
  bestScore: number;
  total: number;
  completed: boolean;
};

type StoredProgress = {
  modules: Record<string, ModuleProgress>;
  totalAnswered: number;
};

type ProgressStats = {
  completedCount: number;
  pendingCount: number;
  averageScore: number;
  bestModule:
    | undefined
    | (ModuleProgress & {
        module: QuizModule;
        percentage: number;
      });
  totalQuestions: number;
  answeredQuestions: number;
  generalPercent: number;
  allCompleted: boolean;
};

const storageKey = 'laboratorio-color-pmu-progress';

const createInitialProgress = (): StoredProgress => ({
  modules: {},
  totalAnswered: 0,
});

const getModuleProgress = (progress: StoredProgress, module: QuizModule): ModuleProgress => {
  return (
    progress.modules[module.id] ?? {
      answered: 0,
      score: 0,
      bestScore: 0,
      total: module.questions.length,
      completed: false,
    }
  );
};

const classNames = (...values: Array<string | false | undefined>) => values.filter(Boolean).join(' ');

function App() {
  const [view, setView] = useState<View>('home');
  const [activeModuleId, setActiveModuleId] = useState(quizModules[0]?.id ?? '');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [sessionScore, setSessionScore] = useState(0);
  const [lastResult, setLastResult] = useState<{ moduleId: string; score: number } | null>(null);
  const [progress, setProgress] = useState<StoredProgress>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as StoredProgress) : createInitialProgress();
    } catch {
      return createInitialProgress();
    }
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(progress));
  }, [progress]);

  const activeModule = useMemo(
    () => quizModules.find((module) => module.id === activeModuleId) ?? quizModules[0],
    [activeModuleId],
  );

  const progressStats = useMemo(() => {
    const completedModules = quizModules.filter((module) => getModuleProgress(progress, module).completed);
    const moduleScores = quizModules.map((module) => {
      const moduleProgress = getModuleProgress(progress, module);
      const percentage = moduleProgress.total ? Math.round((moduleProgress.bestScore / moduleProgress.total) * 100) : 0;
      return { module, percentage, ...moduleProgress };
    });
    const finishedScores = moduleScores.filter((item) => item.completed);
    const averageScore = finishedScores.length
      ? Math.round(finishedScores.reduce((sum, item) => sum + item.percentage, 0) / finishedScores.length)
      : 0;
    const bestModule = finishedScores.sort((a, b) => b.percentage - a.percentage)[0];
    const totalQuestions = quizModules.reduce((sum, module) => sum + module.questions.length, 0);
    const answeredQuestions = quizModules.reduce((sum, module) => sum + Math.min(getModuleProgress(progress, module).answered, module.questions.length), 0);

    return {
      completedCount: completedModules.length,
      pendingCount: quizModules.length - completedModules.length,
      averageScore,
      bestModule,
      totalQuestions,
      answeredQuestions,
      generalPercent: totalQuestions ? Math.round((answeredQuestions / totalQuestions) * 100) : 0,
      allCompleted: completedModules.length === quizModules.length,
    };
  }, [progress]);

  const navigate = (nextView: View) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setQuestionIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setSessionScore(0);
    navigate('quiz');
  };

  const answerQuestion = () => {
    if (selectedOption === null || hasAnswered) return;

    const isCorrect = selectedOption === activeModule.questions[questionIndex].correctAnswer;
    const nextScore = sessionScore + (isCorrect ? 1 : 0);
    const nextAnswered = questionIndex + 1;

    setSessionScore(nextScore);
    setHasAnswered(true);
    setProgress((current) => {
      const currentModuleProgress = getModuleProgress(current, activeModule);
      return {
        ...current,
        modules: {
          ...current.modules,
          [activeModule.id]: {
            ...currentModuleProgress,
            answered: Math.max(currentModuleProgress.answered, nextAnswered),
            score: nextScore,
            total: activeModule.questions.length,
            completed: currentModuleProgress.completed,
          },
        },
        totalAnswered: current.totalAnswered + 1,
      };
    });
  };

  const finishModule = () => {
    const finalScore = sessionScore;
    setProgress((current) => {
      const currentModuleProgress = getModuleProgress(current, activeModule);
      return {
        ...current,
        modules: {
          ...current.modules,
          [activeModule.id]: {
            answered: activeModule.questions.length,
            score: finalScore,
            bestScore: Math.max(currentModuleProgress.bestScore, finalScore),
            total: activeModule.questions.length,
            completed: true,
          },
        },
      };
    });
    setLastResult({ moduleId: activeModule.id, score: finalScore });
    navigate('result');
  };

  const nextQuestion = () => {
    if (questionIndex + 1 >= activeModule.questions.length) {
      finishModule();
      return;
    }
    setQuestionIndex((current) => current + 1);
    setSelectedOption(null);
    setHasAnswered(false);
  };

  const repeatModule = (moduleId = activeModule.id) => startModule(moduleId);

  const continueNextModule = () => {
    const currentIndex = quizModules.findIndex((module) => module.id === activeModule.id);
    const nextModule = quizModules[currentIndex + 1];
    if (nextModule) {
      startModule(nextModule.id);
    } else {
      navigate('complete');
    }
  };

  const resetProgress = () => {
    const confirmed = window.confirm('¿Quieres reiniciar tu progreso del Laboratorio de Color PMU?');
    if (!confirmed) return;
    setProgress(createInitialProgress());
    setQuestionIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setSessionScore(0);
    setLastResult(null);
  };

  return (
    <main className="min-h-screen bg-cream text-text">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-28 pt-4 sm:px-6 lg:px-8">
        <LayoutHeader currentView={view} onNavigate={navigate} />

        {view === 'home' && (
          <HomeScreen
            onStart={() => startModule(quizModules[0].id)}
            onModules={() => navigate('modules')}
            onProgress={() => navigate('progress')}
          />
        )}
        {view === 'modules' && <ModuleList progress={progress} onStartModule={startModule} />}
        {view === 'quiz' && activeModule && (
          <QuizScreen
            module={activeModule}
            questionIndex={questionIndex}
            selectedOption={selectedOption}
            hasAnswered={hasAnswered}
            score={sessionScore}
            onSelect={setSelectedOption}
            onAnswer={answerQuestion}
            onNext={nextQuestion}
          />
        )}
        {view === 'result' && activeModule && (
          <ResultScreen
            module={activeModule}
            score={lastResult?.score ?? sessionScore}
            onRepeat={() => repeatModule()}
            onModules={() => navigate('modules')}
            onContinue={continueNextModule}
          />
        )}
        {view === 'progress' && (
          <ProgressDashboard progress={progress} stats={progressStats} onReset={resetProgress} onModules={() => navigate('modules')} />
        )}
        {view === 'complete' && (
          <CompletionScreen onRepeat={() => startModule(quizModules[0].id)} onProgress={() => navigate('progress')} onHome={() => navigate('home')} />
        )}
      </div>
    </main>
  );
}

type NavigateHandler = (view: View) => void;

function LayoutHeader({ currentView, onNavigate }: { currentView: View; onNavigate: NavigateHandler }) {
  const navItems: Array<{ label: string; view: View }> = [
    { label: 'Inicio', view: 'home' },
    { label: 'Módulos', view: 'modules' },
    { label: 'Mi progreso', view: 'progress' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 -mx-4 border-b border-gold/20 bg-cream/92 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <button
            className="group flex items-center gap-3 text-left focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold/40"
            onClick={() => onNavigate('home')}
            type="button"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-gold/60 bg-plum text-sm font-semibold text-cream shadow-soft">
              PMU
            </span>
            <span>
              <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-caramel">Aprende PMU</span>
              <span className="block text-base font-semibold text-cacao">Laboratorio de Color</span>
            </span>
          </button>
          <nav className="hidden items-center rounded-full border border-gold/25 bg-white/45 p-1 shadow-soft md:flex">
            {navItems.map((item) => (
              <button
                className={classNames(
                  'rounded-full px-4 py-2 text-sm font-semibold transition',
                  currentView === item.view ? 'bg-plum text-cream shadow-soft' : 'text-cacao hover:bg-champagne/70',
                )}
                key={item.view}
                onClick={() => onNavigate(item.view)}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 rounded-[1.35rem] border border-gold/30 bg-cream/96 p-1 shadow-premium backdrop-blur-xl md:hidden">
        {navItems.map((item) => (
          <button
            className={classNames(
              'rounded-2xl px-2 py-3 text-xs font-semibold transition',
              currentView === item.view ? 'bg-plum text-cream' : 'text-cacao',
            )}
            key={item.view}
            onClick={() => onNavigate(item.view)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </nav>
    </>
  );
}

function HomeScreen({ onStart, onModules, onProgress }: { onStart: () => void; onModules: () => void; onProgress: () => void }) {
  const benefits = [
    'Estudia por módulos.',
    'Refuerza conceptos técnicos.',
    'Recibe retroalimentación inmediata.',
    'Guarda tu progreso.',
    'Ideal como complemento del ebook.',
  ];

  return (
    <section className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
      <div className="max-w-3xl">
        <Badge>Mini quiz educativo</Badge>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.96] text-deepBrown sm:text-6xl lg:text-7xl">
          Laboratorio de Color PMU
        </h1>
        <p className="mt-5 max-w-2xl text-xl font-medium text-plum">
          Entrena tu criterio profesional en colorimetría y pigmentología aplicada a cejas.
        </p>
        <p className="mt-5 max-w-2xl text-base leading-8 text-cacao/85 sm:text-lg">
          Practica conceptos clave de la guía Colorimetría & Pigmentología para Micropigmentación de Cejas mediante
          preguntas por módulos, retroalimentación inmediata y progreso de estudio.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button onClick={onStart}>Comenzar quiz</Button>
          <Button variant="secondary" onClick={onModules}>
            Ver módulos
          </Button>
        </div>
        <button className="mt-5 text-sm font-semibold text-caramel underline-offset-4 hover:underline" onClick={onProgress} type="button">
          Ver mi progreso de estudio
        </button>
      </div>

      <div className="relative">
        <div className="absolute -inset-3 rounded-[2rem] border border-gold/20 bg-champagne/25" />
        <div className="relative overflow-hidden rounded-[2rem] border border-gold/35 bg-white/55 p-5 shadow-premium backdrop-blur">
          <div className="rounded-[1.45rem] border border-gold/20 bg-gradient-to-br from-cream via-champagne/50 to-white p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-caramel">Colorimetría activa</p>
                <h2 className="mt-3 text-2xl font-semibold text-deepBrown">No memorices fórmulas: comprende el comportamiento del color.</h2>
              </div>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-gold/50 bg-plum text-sm font-bold text-cream">
                CI
              </span>
            </div>
            <div className="mt-7 grid gap-3">
              {benefits.map((benefit, index) => (
                <div className="flex items-center gap-3 rounded-2xl border border-gold/20 bg-cream/80 p-3" key={benefit}>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 text-sm font-bold text-caramel">
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold text-cacao">{benefit}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 rounded-2xl border border-caramel/20 bg-white/60 p-4 text-sm leading-6 text-cacao/80">
              Herramienta educativa. No reemplaza formación práctica ni evaluación profesional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModuleList({ progress, onStartModule }: { progress: StoredProgress; onStartModule: (moduleId: string) => void }) {
  return (
    <section className="py-8">
      <SectionIntro
        eyebrow="Estudia por módulos"
        title="Módulos del laboratorio"
        text="Cada tarjeta guarda avance localmente para que puedas volver y reforzar los conceptos de la guía."
      />
      <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {quizModules.map((module) => (
          <ModuleCard key={module.id} module={module} progress={getModuleProgress(progress, module)} onStart={() => onStartModule(module.id)} />
        ))}
      </div>
    </section>
  );
}

function ModuleCard({ module, progress, onStart }: { module: QuizModule; progress: ModuleProgress; onStart: () => void }) {
  const percent = Math.round((Math.min(progress.answered, module.questions.length) / module.questions.length) * 100);
  const status = progress.completed ? 'Completado' : progress.answered > 0 ? 'En progreso' : 'No iniciado';

  return (
    <article className="flex min-h-[325px] flex-col rounded-[1.6rem] border border-gold/30 bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-premium">
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/50 bg-cream text-lg font-bold text-plum">
          {module.moduleNumber}
        </span>
        <Badge tone={progress.completed ? 'complete' : progress.answered > 0 ? 'active' : 'neutral'}>{status}</Badge>
      </div>
      <h3 className="mt-5 text-2xl font-semibold leading-tight text-deepBrown">Módulo {module.moduleNumber} · {module.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-cacao/82">{module.description}</p>
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-sm font-semibold text-cacao">
          <span>{module.questions.length} preguntas</span>
          <span>{percent}% avance</span>
        </div>
        <ProgressBar value={percent} />
      </div>
      <Button className="mt-5 w-full" onClick={onStart}>
        Estudiar módulo
      </Button>
    </article>
  );
}

function QuizScreen({
  module,
  questionIndex,
  selectedOption,
  hasAnswered,
  score,
  onSelect,
  onAnswer,
  onNext,
}: {
  module: QuizModule;
  questionIndex: number;
  selectedOption: number | null;
  hasAnswered: boolean;
  score: number;
  onSelect: (index: number) => void;
  onAnswer: () => void;
  onNext: () => void;
}) {
  const question = module.questions[questionIndex];
  const percent = Math.round(((questionIndex + (hasAnswered ? 1 : 0)) / module.questions.length) * 100);
  const isCorrect = selectedOption === question.correctAnswer;

  return (
    <section className="mx-auto w-full max-w-4xl py-8">
      <div className="rounded-[1.7rem] border border-gold/30 bg-white/55 p-4 shadow-premium sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge>Módulo {module.moduleNumber}</Badge>
            <h1 className="mt-3 text-2xl font-semibold text-deepBrown sm:text-3xl">{module.title}</h1>
          </div>
          <div className="rounded-2xl border border-gold/30 bg-cream px-4 py-3 text-sm font-semibold text-cacao">
            Puntaje: {score}/{module.questions.length}
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-cacao/85">
            <span>Pregunta {questionIndex + 1} de {module.questions.length}</span>
            <span>{percent}%</span>
          </div>
          <ProgressBar value={percent} />
        </div>

        <div className="mt-7 rounded-[1.4rem] border border-gold/20 bg-cream/80 p-4 sm:p-5">
          <h2 className="text-xl font-semibold leading-snug text-text sm:text-2xl">{question.question}</h2>
          <div className="mt-5 grid gap-3">
            {question.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const isAnswer = hasAnswered && index === question.correctAnswer;
              const isWrongSelection = hasAnswered && isSelected && !isCorrect;

              return (
                <button
                  className={classNames(
                    'flex min-h-[58px] items-center gap-3 rounded-2xl border p-4 text-left text-sm font-semibold leading-5 transition sm:text-base',
                    !hasAnswered && isSelected && 'border-plum bg-plum/8 text-plum',
                    !hasAnswered && !isSelected && 'border-gold/22 bg-white/75 text-cacao hover:border-gold/60 hover:bg-champagne/45',
                    isAnswer && 'border-success/45 bg-success/10 text-deepBrown',
                    isWrongSelection && 'border-caramel/55 bg-caramel/10 text-deepBrown',
                    hasAnswered && !isAnswer && !isWrongSelection && 'border-gold/15 bg-white/45 text-cacao/65',
                  )}
                  disabled={hasAnswered}
                  key={option}
                  onClick={() => onSelect(index)}
                  type="button"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-current/25 text-xs font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              className={classNames(
                'mt-5 rounded-2xl border p-4 text-sm leading-6',
                isCorrect ? 'border-success/35 bg-success/10 text-deepBrown' : 'border-caramel/45 bg-caramel/10 text-cacao',
              )}
            >
              <p className="font-bold">
                {isCorrect
                  ? 'Correcto. Esta respuesta demuestra comprensión del comportamiento óptico del color en la piel.'
                  : 'No exactamente. Revisa el concepto con calma.'}
              </p>
              <p className="mt-2">{question.explanation}</p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          {!hasAnswered ? (
            <Button className="sm:min-w-44" disabled={selectedOption === null} onClick={onAnswer}>
              Responder
            </Button>
          ) : (
            <Button className="sm:min-w-44" onClick={onNext}>
              {questionIndex + 1 === module.questions.length ? 'Ver resultado' : 'Siguiente'}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

function ResultScreen({
  module,
  score,
  onRepeat,
  onModules,
  onContinue,
}: {
  module: QuizModule;
  score: number;
  onRepeat: () => void;
  onModules: () => void;
  onContinue: () => void;
}) {
  const percentage = Math.round((score / module.questions.length) * 100);
  const message =
    percentage >= 80
      ? 'Excelente. Tienes una base sólida en este módulo. Puedes avanzar o repetirlo para reforzar.'
      : percentage >= 50
        ? 'Buen avance. Te recomendamos repasar el módulo en la guía y repetir el quiz.'
        : 'Este tema necesita más estudio. Vuelve a revisar la guía y repite el módulo con calma.';

  return (
    <section className="mx-auto grid min-h-[70vh] w-full max-w-3xl place-items-center py-10">
      <div className="w-full rounded-[2rem] border border-gold/35 bg-white/60 p-6 text-center shadow-premium sm:p-8">
        <Badge>Resultado del módulo</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-deepBrown">{module.title}</h1>
        <div className="mx-auto mt-7 grid h-36 w-36 place-items-center rounded-full border border-gold/45 bg-cream shadow-soft">
          <span>
            <span className="block text-4xl font-bold text-plum">{percentage}%</span>
            <span className="text-sm font-semibold text-cacao">{score}/{module.questions.length}</span>
          </span>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-cacao/85">{message}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <Button variant="secondary" onClick={onRepeat}>
            Repetir módulo
          </Button>
          <Button variant="secondary" onClick={onModules}>
            Volver a módulos
          </Button>
          <Button onClick={onContinue}>Continuar</Button>
        </div>
      </div>
    </section>
  );
}

function ProgressDashboard({
  progress,
  stats,
  onReset,
  onModules,
}: {
  progress: StoredProgress;
  stats: ProgressStats;
  onReset: () => void;
  onModules: () => void;
}) {
  const bestModuleText = stats.bestModule ? `${stats.bestModule.module.title} (${stats.bestModule.percentage}%)` : 'Aún sin módulos completados';

  return (
    <section className="py-8">
      <SectionIntro
        eyebrow="Mi progreso"
        title="Tu avance de estudio"
        text="El progreso se guarda en este navegador mediante localStorage para que puedas continuar después."
      />
      <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Módulos completados" value={`${stats.completedCount}/${quizModules.length}`} />
        <StatCard label="Puntaje promedio" value={`${stats.averageScore}%`} />
        <StatCard label="Mejor módulo" value={bestModuleText} wide />
        <StatCard label="Módulos pendientes" value={stats.pendingCount.toString()} />
        <StatCard label="Preguntas respondidas" value={progress.totalAnswered.toString()} />
      </div>

      <div className="mt-6 rounded-[1.7rem] border border-gold/30 bg-white/55 p-5 shadow-soft">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-deepBrown">Avance general</h2>
            <p className="mt-1 text-sm text-cacao/75">{stats.answeredQuestions} de {stats.totalQuestions} preguntas desbloqueadas en módulos.</p>
          </div>
          <span className="text-2xl font-bold text-plum">{stats.generalPercent}%</span>
        </div>
        <div className="mt-4">
          <ProgressBar value={stats.generalPercent} />
        </div>
      </div>

      {stats.allCompleted && (
        <div className="mt-6 rounded-[1.7rem] border border-gold/35 bg-plum p-5 text-cream shadow-premium">
          <h2 className="text-2xl font-semibold">Has completado el Laboratorio de Color PMU</h2>
          <p className="mt-3 leading-7 text-cream/85">
            Este recorrido te ayuda a reforzar conceptos clave de colorimetría y pigmentología aplicados a cejas. Recuerda que el color
            no se elige solo por gusto: se interpreta desde la piel, la luz, la profundidad y la composición del pigmento.
          </p>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button onClick={onModules}>Estudiar módulos</Button>
        <Button variant="secondary" onClick={onReset}>
          Reiniciar progreso
        </Button>
      </div>
    </section>
  );
}

function CompletionScreen({ onRepeat, onProgress, onHome }: { onRepeat: () => void; onProgress: () => void; onHome: () => void }) {
  return (
    <section className="mx-auto grid min-h-[72vh] max-w-4xl place-items-center py-10 text-center">
      <div className="rounded-[2rem] border border-gold/35 bg-white/60 p-6 shadow-premium sm:p-9">
        <Badge>Recorrido completado</Badge>
        <h1 className="mt-4 text-4xl font-semibold text-deepBrown">Has completado el Laboratorio de Color PMU</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-cacao/85">
          Este recorrido te ayuda a reforzar conceptos clave de colorimetría y pigmentología aplicados a cejas. Recuerda que el color
          no se elige solo por gusto: se interpreta desde la piel, la luz, la profundidad y la composición del pigmento.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <Button variant="secondary" onClick={onRepeat}>
            Repetir módulos
          </Button>
          <Button onClick={onProgress}>Ver progreso</Button>
          <Button variant="secondary" onClick={onHome}>
            Volver al inicio
          </Button>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="max-w-3xl">
      <Badge>{eyebrow}</Badge>
      <h1 className="mt-4 text-4xl font-semibold text-deepBrown sm:text-5xl">{title}</h1>
      <p className="mt-4 text-base leading-7 text-cacao/80 sm:text-lg">{text}</p>
    </div>
  );
}

function StatCard({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <article className={classNames('rounded-[1.4rem] border border-gold/30 bg-card p-5 shadow-soft', wide && 'md:col-span-2 xl:col-span-1')}>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-caramel">{label}</p>
      <p className="mt-3 text-2xl font-semibold leading-tight text-deepBrown">{value}</p>
    </article>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-3 overflow-hidden rounded-full bg-cacao/10">
      <div className="h-full rounded-full bg-gradient-to-r from-caramel via-gold to-plum transition-all duration-500" style={{ width: `${value}%` }} />
    </div>
  );
}

function Button({
  children,
  className,
  disabled,
  onClick,
  variant = 'primary',
}: {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <button
      className={classNames(
        'inline-flex min-h-[52px] items-center justify-center rounded-2xl border px-5 py-3 text-center text-sm font-bold shadow-soft transition focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold/45 disabled:cursor-not-allowed disabled:opacity-50',
        variant === 'primary'
          ? 'border-gold/70 bg-plum text-cream hover:-translate-y-0.5 hover:bg-deepBrown'
          : 'border-gold/60 bg-transparent text-plum hover:-translate-y-0.5 hover:bg-champagne/55',
        className,
      )}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'active' | 'complete' }) {
  return (
    <span
      className={classNames(
        'inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]',
        tone === 'neutral' && 'border-gold/35 bg-champagne/45 text-caramel',
        tone === 'active' && 'border-caramel/35 bg-caramel/10 text-caramel',
        tone === 'complete' && 'border-success/35 bg-success/10 text-successText',
      )}
    >
      {children}
    </span>
  );
}

export default App;
