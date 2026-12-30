import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronRight,
  Printer,
  Save,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  HelpCircle,
  Users,
  FileText,
  X,
} from 'lucide-react';
import {
  AppRoute,
  DescriptiveBand,
  DevelopmentActionItem,
  EvaluationSession,
  InterviewQuestionItem,
  ModuleResultMetric,
} from '../types/infinity';
import { ASSESSMENT_MODULES } from '../data/infinityData';
import { BrandMark } from '../components/BrandMark';
import { InfinityLogo3D } from '../components/InfinityLogo3D';
import { HomePanelButton } from '../components/HomePanelButton';
import { SectionHeroCard } from '../components/SectionHeroCard';
import { RadarChart } from '../components/Charts';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';

interface ResultsReportProps {
  sessions: EvaluationSession[];
  selectedCode: string;
  onSelectCode: (code: string) => void;
  onSaveReviewerNote: (code: string, note: string) => void;
  onNavigate: (route: AppRoute) => void;
  onToast: (msg: string) => void;
}

function classifyScale5(val: number, expected: number): DescriptiveBand {
  if (val <= 0) return 'Pendiente de aplicación';
  if (val < 3.0) return 'Inicial / Requiere fortalecimiento';
  if (val < 3.85 && val < expected - 0.15) return 'Básico / En desarrollo';
  if (val >= 4.3 && val >= expected) return 'Destacado / Fortaleza';
  return 'Adecuado / Esperado';
}

function bandVisualStyle(band: DescriptiveBand): {
  badgeClass: string;
  barClass: string;
  textClass: string;
  shortTag: string;
} {
  switch (band) {
    case 'Destacado / Fortaleza':
      return {
        badgeClass:
          'bg-link-container text-on-link-container border border-link/25',
        barClass: 'bg-link',
        textClass: 'text-link',
        shortTag: 'Destacado',
      };
    case 'Adecuado / Esperado':
      return {
        badgeClass:
          'bg-primary-container text-on-primary-container border border-primary/25',
        barClass: 'bg-primary',
        textClass: 'text-primary',
        shortTag: 'Adecuado',
      };
    case 'Básico / En desarrollo':
      return {
        badgeClass:
          'bg-warning-container text-on-warning-container border border-warning/25',
        barClass: 'bg-warning',
        textClass: 'text-warning',
        shortTag: 'En desarrollo',
      };
    case 'Inicial / Requiere fortalecimiento':
      return {
        badgeClass:
          'bg-error-container text-on-error-container border border-error/25',
        barClass: 'bg-error',
        textClass: 'text-error',
        shortTag: 'Inicial',
      };
    default:
      return {
        badgeClass:
          'bg-surface text-text-secondary border border-outline-subtle',
        barClass: 'bg-outline',
        textClass: 'text-text-secondary',
        shortTag: 'Pendiente',
      };
  }
}

function compareToExpected(
  actual: number | null,
  expected: number
): {
  label: string;
  deltaText: string;
  toneClass: string;
  icon: 'up' | 'aligned' | 'down' | 'pending';
} {
  if (actual === null || actual <= 0) {
    return {
      label: 'Sin aplicar aún',
      deltaText: '—',
      toneClass: 'text-text-secondary',
      icon: 'pending',
    };
  }
  const diff = Number((actual - expected).toFixed(1));
  if (diff >= 0.2) {
    return {
      label: 'Por encima',
      deltaText: `+${diff.toFixed(1)}`,
      toneClass: 'text-link',
      icon: 'up',
    };
  }
  if (diff <= -0.2) {
    return {
      label: 'Por debajo',
      deltaText: diff.toFixed(1),
      toneClass: diff <= -0.8 ? 'text-error' : 'text-warning',
      icon: 'down',
    };
  }
  return {
    label: 'Alineado',
    deltaText: diff === 0 ? '0.0' : `${diff > 0 ? '+' : ''}${diff.toFixed(1)}`,
    toneClass: 'text-primary',
    icon: 'aligned',
  };
}

function priorityStyle(priority: DevelopmentActionItem['priority']): {
  labelClass: string;
  surfaceClass: string;
  stepNum: string;
} {
  if (priority === 'Prioridad alta') {
    return {
      labelClass: 'bg-error-container text-on-error-container border border-error/25',
      surfaceClass: 'border-outline-subtle bg-surface-card',
      stepNum: '01',
    };
  }
  if (priority === 'Prioridad media') {
    return {
      labelClass:
        'bg-warning-container text-on-warning-container border border-warning/25',
      surfaceClass: 'border-outline-subtle bg-surface-card',
      stepNum: '02',
    };
  }
  return {
    labelClass:
      'bg-primary-container text-on-primary-container border border-primary/25',
    surfaceClass: 'border-outline-subtle bg-surface-card',
    stepNum: '03',
  };
}

function buildJobImpactLine(
  metric: ModuleResultMetric,
  profileName: string
): string {
  if (metric.pending) {
    return `Aún sin medir; completar ${metric.code} aportará referencia práctica sobre tareas clave de ${profileName}.`;
  }
  switch (metric.band) {
    case 'Destacado / Fortaleza':
      return `Genera aporte inmediato en ${profileName} y puede servir como referente de buenas prácticas en el equipo.`;
    case 'Adecuado / Esperado':
      return `Cumple el estándar operativo esperado del puesto; mantendrá autonomía estable con seguimiento habitual.`;
    case 'Básico / En desarrollo':
      return `Requiere acompañamiento práctico y guías claras en los primeros 30–60 días para consolidar consistencia.`;
    case 'Inicial / Requiere fortalecimiento':
      return `Conviene priorizar formación aplicada y revisión cercana antes de delegar tareas críticas en esta área.`;
    default:
      return `Resultado orientativo para alinear expectativas de desempeño en ${profileName}.`;
  }
}

interface ReadGuideButtonProps {
  id: string;
  openId: string | null;
  onToggle: (id: string) => void;
  title: string;
  body: string;
}

const ReadGuideButton: React.FC<ReadGuideButtonProps> = ({
  id,
  openId,
  onToggle,
  title,
  body,
}) => {
  const isOpen = openId === id;
  return (
    <div className="relative no-print">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        aria-controls={`guide-${id}`}
        className={`inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-md border font-label text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
          isOpen
            ? 'border-primary bg-primary-container/50 text-on-primary-container'
            : 'border-outline-subtle bg-surface text-link hover:border-primary hover:bg-primary-container/25'
        }`}
      >
        <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>¿Cómo leer este resultado?</span>
      </button>

      {isOpen && (
        <div
          id={`guide-${id}`}
          role="region"
          aria-label={title}
          className="mt-2 sm:mt-0 sm:absolute sm:right-0 sm:top-full sm:pt-2 z-30 w-full sm:w-80"
        >
          <div className="bg-night-navy text-on-night-navy border border-luminous-teal/35 rounded-xl p-4 shadow-lg flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <span className="font-label text-xs font-semibold text-luminous-teal">
                {title}
              </span>
              <button
                type="button"
                onClick={() => onToggle(id)}
                aria-label="Cerrar guía de lectura"
                className="w-6 h-6 rounded flex items-center justify-center text-on-night-navy/80 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="font-body text-xs leading-5 text-on-night-navy/90">
              {body}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export const ResultsReport: React.FC<ResultsReportProps> = ({
  sessions,
  selectedCode,
  onSelectCode,
  onSaveReviewerNote,
  onNavigate,
  onToast,
}) => {
  const session =
    sessions.find((s) => s.code === selectedCode) || sessions[0];
  const [noteDraft, setNoteDraft] = useState(session.reviewerNote);
  const [viewMode, setViewMode] = useState<'complete' | 'coaching'>('complete');
  const [openGuideId, setOpenGuideId] = useState<string | null>(null);

  const toggleGuide = (id: string) => {
    setOpenGuideId((curr) => (curr === id ? null : id));
  };

  useEffect(() => {
    setNoteDraft(session.reviewerNote);
    setOpenGuideId(null);
  }, [session.code, session.reviewerNote]);

  // Guarantee EVERY module assigned in session.modules is rendered without omissions
  const resolvedModules: ModuleResultMetric[] = useMemo(() => {
    const metricMap = new Map(session.moduleMetrics.map((m) => [m.code, m]));
    const orderedCodes = Array.from(
      new Set([...session.modules, ...session.moduleMetrics.map((m) => m.code)])
    );

    return orderedCodes.map((code, idx) => {
      const existing = metricMap.get(code);
      const catalogMod = ASSESSMENT_MODULES.find((m) => m.id === code);
      if (existing) {
        const isPending =
          existing.pending === true ||
          existing.scoreScale5 === null ||
          existing.scoreLabel.toLowerCase().includes('pendiente');
        const expected = existing.expectedScale5 ?? 4.0;
        const score5 = isPending
          ? null
          : existing.scoreScale5 ?? Number(((existing.percentage / 100) * 5).toFixed(1));
        const band: DescriptiveBand =
          existing.band ||
          (isPending
            ? 'Pendiente de aplicación'
            : classifyScale5(score5 ?? 0, expected));
        return {
          ...existing,
          name:
            existing.name ||
            (catalogMod ? `${code} · ${catalogMod.name}` : `${code} · Módulo asignado`),
          scoreScale5: score5,
          expectedScale5: expected,
          expectedLabel:
            existing.expectedLabel || `${expected.toFixed(1)} / 5.0 · Adecuado`,
          pending: isPending,
          band,
          practicalInterpretation:
            existing.practicalInterpretation ||
            (isPending
              ? `Módulo pendiente de aplicación. ${catalogMod?.shortUtility || 'Aportará referencia descriptiva al finalizar la batería.'}`
              : catalogMod?.shortUtility ||
                'Resultado descriptivo útil para orientar conversación de desarrollo.'),
        };
      }

      const tone: 'primary' | 'link' | 'future' =
        code.startsWith('F')
          ? 'future'
          : idx % 2 === 0
            ? 'primary'
            : 'link';
      return {
        code,
        name: catalogMod ? `${code} · ${catalogMod.name}` : `${code} · Módulo asignado`,
        scoreLabel: 'Pendiente de aplicación',
        scoreScale5: null,
        expectedScale5: 4.0,
        expectedLabel: '4.0 / 5.0 · Adecuado',
        percentage: 0,
        pending: true,
        band: 'Pendiente de aplicación',
        practicalInterpretation:
          catalogMod?.shortUtility
            ? `Módulo pendiente de aplicación. Evaluará: ${catalogMod.shortUtility.toLowerCase()}`
            : 'Módulo asignado en la batería, aún pendiente de completar por la persona participante.',
        tone,
      };
    });
  }, [session]);

  const totalModules = resolvedModules.length;
  const completedModules = resolvedModules.filter((m) => !m.pending).length;
  const pendingModules = resolvedModules.filter((m) => m.pending);
  const progressPct =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const isNotStarted = completedModules === 0;
  const isPartial =
    !isNotStarted &&
    (completedModules < totalModules || session.status === 'En progreso');
  const isReviewPending =
    !isNotStarted && !isPartial && session.status === 'Revisión';

  const statusBanner = useMemo(() => {
    if (isNotStarted) {
      return {
        title: 'Infinity Analytics · Informe pendiente de inicio',
        subtitle: `0 de ${totalModules} módulos aplicados · Invitación vigente esperando inicio de la persona participante.`,
        statusLabel: 'Invitada (0%)',
        accentTextClass: 'text-luminous-teal',
      };
    }
    if (isPartial) {
      return {
        title: 'Infinity Analytics · Informe preliminar en progreso',
        subtitle: `${completedModules} de ${totalModules} módulos completados (${progressPct}%) · Faltan ${pendingModules.map((m) => m.code).join(', ')} para cerrar la síntesis completa.`,
        statusLabel: `En progreso · ${completedModules}/${totalModules} módulos`,
        accentTextClass: 'text-amber-300',
      };
    }
    if (isReviewPending) {
      return {
        title: 'Infinity Analytics · Síntesis completada (contexto Shield en revisión)',
        subtitle: `${completedModules} de ${totalModules} módulos aplicados · Se documentó una incidencia técnica para lectura contextual humana.`,
        statusLabel: `Revisión Shield · ${completedModules}/${totalModules} módulos`,
        accentTextClass: 'text-amber-300',
      };
    }
    return {
      title: 'Infinity Analytics · Síntesis descriptiva completada',
      subtitle: `${completedModules} de ${totalModules} módulos completados (${progressPct}%) · Lectura descriptiva y formativa lista para acompañamiento.`,
      statusLabel: `Completada · ${completedModules}/${totalModules} módulos`,
      accentTextClass: 'text-luminous-teal',
    };
  }, [isNotStarted, isPartial, isReviewPending, completedModules, totalModules, progressPct, pendingModules]);

  const expectedRadar = useMemo(() => {
    if (
      session.radarExpectedValues &&
      session.radarExpectedValues.length === session.radarLabels.length
    ) {
      return session.radarExpectedValues;
    }
    return session.radarLabels.map(() => 4.0);
  }, [session.radarExpectedValues, session.radarLabels]);

  const radarRows = useMemo(
    () =>
      session.radarLabels.map((label, idx) => {
        const actual = session.radarValues[idx] ?? 0;
        const expected = expectedRadar[idx] ?? 4.0;
        const isDimPending = actual <= 0;
        const band = isDimPending
          ? ('Pendiente de aplicación' as DescriptiveBand)
          : classifyScale5(actual, expected);
        const cmp = compareToExpected(isDimPending ? null : actual, expected);
        return { label, actual, expected, isDimPending, band, cmp };
      }),
    [session.radarLabels, session.radarValues, expectedRadar]
  );

  // Executive KPIs derived faithfully from real module/radar data
  const evaluatedModules = resolvedModules.filter(
    (m) => !m.pending && m.scoreScale5 !== null
  );
  const alignedOrAboveCount = evaluatedModules.filter(
    (m) => (m.scoreScale5 ?? 0) >= m.expectedScale5 - 0.15
  ).length;
  const strongestModule = useMemo(() => {
    if (evaluatedModules.length === 0) return null;
    return [...evaluatedModules].sort(
      (a, b) => (b.scoreScale5 ?? 0) - (a.scoreScale5 ?? 0)
    )[0];
  }, [evaluatedModules]);

  const priorityFocusModule = useMemo(() => {
    if (evaluatedModules.length > 0) {
      const belowExpected = [...evaluatedModules].sort(
        (a, b) =>
          (a.scoreScale5 ?? 0) -
          a.expectedScale5 -
          ((b.scoreScale5 ?? 0) - b.expectedScale5)
      )[0];
      if ((belowExpected.scoreScale5 ?? 0) < belowExpected.expectedScale5) {
        return belowExpected;
      }
    }
    if (pendingModules.length > 0) return pendingModules[0];
    return evaluatedModules[evaluatedModules.length - 1] || null;
  }, [evaluatedModules, pendingModules]);

  const executiveSummaryText =
    session.executiveSummary ||
    (isPartial
      ? `Informe preliminar en progreso con ${completedModules} de ${totalModules} módulos aplicados para ${session.profileName}. ${session.strengths} Conviene completar los módulos pendientes (${pendingModules.map((m) => m.code).join(', ')}) antes de emitir conclusiones de desarrollo.`
      : `${session.strengths} ${session.devActions}`);

  const developmentPlan: DevelopmentActionItem[] = useMemo(() => {
    if (session.developmentPlan && session.developmentPlan.length > 0) {
      return session.developmentPlan;
    }
    return [
      {
        priority: 'Prioridad alta',
        skill: priorityFocusModule
          ? priorityFocusModule.name
          : 'Completar batería asignada',
        action: session.devActions,
        howToApply:
          'Acordar objetivos prácticos en conversación 1 a 1 con jefatura y revisar avances a 30 días.',
      },
      {
        priority: 'Prioridad media',
        skill: 'Seguimiento y consolidación en puesto',
        action:
          'Definir ejemplos observables de aplicación diaria vinculados a las funciones clave del puesto.',
        howToApply:
          'Documentar retroalimentación breve quincenal centrada en hábitos de trabajo.',
      },
      {
        priority: 'Potenciar',
        skill: strongestModule ? strongestModule.name : 'Fortalezas observadas',
        action: session.strengths,
        howToApply:
          'Aprovechar esta fortaleza en proyectos colaborativos o acompañamiento a compañeros.',
      },
    ];
  }, [session, priorityFocusModule, strongestModule]);

  const interviewGuide: InterviewQuestionItem[] = useMemo(() => {
    if (session.interviewGuide && session.interviewGuide.length > 0) {
      return session.interviewGuide;
    }
    return [
      {
        focus: priorityFocusModule
          ? `Profundizar en: ${priorityFocusModule.name}`
          : 'Profundizar en funciones clave del puesto',
        question:
          'Cuéntame sobre una situación reciente en la que enfrentaste un reto exigente relacionado con este puesto. ¿Qué pasos seguiste y qué aprendiste?',
        whatToObserve:
          'Claridad para estructurar acciones, manejo de prioridades y aprendizaje práctico.',
      },
      {
        focus: 'Validación de trabajo cotidiano y criterios',
        question:
          'Cuando recibes instrucciones con varias excepciones o cambios de última hora, ¿cómo aseguras que ningún detalle crítico quede fuera?',
        whatToObserve:
          'Hábitos concretos de verificación, comunicación preventiva y orden operativo.',
      },
      {
        focus: 'Colaboración y proyección de desarrollo',
        question:
          '¿En qué habilidad de este rol sientes que aportarías valor inmediato y en cuál te gustaría recibir acompañamiento durante los primeros 90 días?',
        whatToObserve:
          'Autoconocimiento realista, apertura a la retroalimentación y disposición de aprendizaje.',
      },
    ];
  }, [session, priorityFocusModule]);

  return (
    <div className="w-full min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top sticky bar aligned to exact max-w-6xl container */}
      <header className="w-full bg-surface-card border-b border-outline-subtle sticky top-0 z-20 no-print">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 min-h-[68px] py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              aria-label="Ir a Inicio / Panel"
            >
              <InfinityLogo3D size="sm" showText={false} />
            </button>

            <nav
              aria-label="Ubicación actual"
              className="flex items-center gap-1.5 text-sm min-w-0"
            >
              <HomePanelButton onClick={() => onNavigate('dashboard')} />
              <ChevronRight
                className="w-4 h-4 text-outline shrink-0"
                aria-hidden="true"
              />
              <h1 className="font-headline text-sm sm:text-base font-bold text-on-surface tabular-nums truncate">
                Informe Descriptivo · {session.code}
              </h1>
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Seleccionar informe de demostración"
              value={session.code}
              onChange={(e) => onSelectCode(e.target.value)}
              className="min-h-[40px] max-w-[260px] sm:max-w-xs px-3 rounded-md border border-outline bg-surface font-code text-xs font-semibold text-on-surface focus:border-primary focus:outline-none"
            >
              {sessions.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} · {s.profileName} ({s.status})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                onToast('Preparando vista imprimible / PDF del informe...');
                setTimeout(() => window.print(), 200);
              }}
              className="min-h-[40px] px-4 rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Exportar PDF / Imprimir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Centered Report Container */}
      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6 anim-enter print:pb-16">
        {/* Encabezado ejecutivo exclusivo para impresión / PDF */}
        <section className="hidden print:block border-b-2 border-[#0d9488] pb-4 mb-2">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="font-serif text-2xl font-bold bg-gradient-to-r from-[#0d9488] via-[#0891b2] to-[#4f46e5] bg-clip-text text-transparent">
              ∞ Infinity Talent
            </span>
            <span className="px-3 py-1 rounded-full border border-[#0d9488]/40 bg-[#f0fdfa] text-[#0d9488] font-sans text-xs font-semibold">
              Evaluación orientativa y de desarrollo
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#0f172a] mb-3">
            Informe Descriptivo de Evaluación
          </h1>
          <div className="grid grid-cols-4 gap-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-3 text-xs">
            <div>
              <span className="block text-[#64748b] uppercase text-[10px]">Puesto evaluado</span>
              <strong className="text-[#0f172a] font-semibold">{session.profileName}</strong>
            </div>
            <div>
              <span className="block text-[#64748b] uppercase text-[10px]">Código</span>
              <strong className="font-code text-[#0f172a] font-semibold">{session.code}</strong>
            </div>
            <div>
              <span className="block text-[#64748b] uppercase text-[10px]">Estado</span>
              <strong className="text-[#0f172a] font-semibold">{session.status}</strong>
            </div>
            <div>
              <span className="block text-[#64748b] uppercase text-[10px]">Fecha de emisión</span>
              <strong className="text-[#0f172a] font-semibold">{session.dateLabel}</strong>
            </div>
          </div>
          {(session.startedAt || session.completedAt || session.actualDuration) && (
            <div className="mt-2 grid grid-cols-3 gap-3 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl px-3 py-2 text-[11px]">
              <div>
                <span className="block text-[#64748b] uppercase text-[9px]">Inicio</span>
                <span className="font-code text-[#0f172a]">
                  {session.startedAt
                    ? new Date(session.startedAt).toLocaleString('es-CR', {
                        dateStyle: 'short',
                        timeStyle: 'medium',
                      })
                    : '—'}
                </span>
              </div>
              <div>
                <span className="block text-[#64748b] uppercase text-[9px]">Finalización</span>
                <span className="font-code text-[#0f172a]">
                  {session.completedAt
                    ? new Date(session.completedAt).toLocaleString('es-CR', {
                        dateStyle: 'short',
                        timeStyle: 'medium',
                      })
                    : '—'}
                </span>
              </div>
              <div>
                <span className="block text-[#64748b] uppercase text-[9px]">Duración real</span>
                <span className="font-code text-[#0f172a] font-semibold">
                  {session.actualDuration ?? '—'}
                </span>
                {session.timeMode && (
                  <span className="block text-[9px] text-[#64748b]">
                    {session.timeMode === 'open'
                      ? 'Abierto'
                      : session.timeMode === 'stopwatch'
                        ? 'Cronómetro'
                        : `Límite ${session.timeLimitMinutes ?? ''} min`}
                  </span>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Pie de página fijo en todas las hojas del PDF */}
        <footer className="hidden print:flex fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-2.5 items-center justify-between text-[10px] text-[#64748b]">
          <div>
            <span className="font-semibold text-[#0f172a]">Infinity Talent by Novanty CR · </span>
            <span className="font-semibold text-[#0d9488]">Por Andrey Rodríguez</span>
            <span className="block text-[9px] text-[#64748b]">
              Diseñado en Costa Rica · © 2026 Novanty CR.
            </span>
          </div>
          <div className="text-right">
            <span className="block font-semibold text-[#0f172a]">{session.profileName}</span>
            <span className="font-code">{session.code}</span>
          </div>
        </footer>
        {/* Status Banner — Dynamically aligned with real module completion */}
        <div className="print:hidden">
          <SectionHeroCard
            iconName="analytics"
            iconBgClass="bg-gradient-to-br from-emerald-400 to-teal-600 shadow-emerald-500/35"
            kicker="Analítica y lectura ejecutiva · Informes descriptivos"
            kickerClass="text-teal-300"
            titlePrefix="Resultados e"
            titleAccent="informes comparativos"
            titleGradientClass="text-gradient-flow-teal"
            description="Encuentra y revisa el informe completo de cada evaluación: radar comparativo vs. referencia del puesto, bandas descriptivas tipo semáforo e interpretación práctica para orientar entrevistas."
            actionButton={
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-teal-400/35 bg-white/[0.06] text-white hover:bg-teal-500/15 hover:border-teal-300/60 font-label text-sm font-semibold shrink-0 cursor-pointer whitespace-nowrap transition-all"
              >
                <Printer className="w-4 h-4 text-teal-300" />
                Descargar PDF
              </button>
            }
          />
        </div>

        {/* Status Banner — Dynamically aligned with real module completion */}
        <section
          aria-label="Estado del informe"
          className="bg-night-navy text-on-night-navy border border-luminous-teal/30 rounded-xl p-5 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 print-flat"
        >
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {isPartial || isReviewPending ? (
                <AlertCircle
                  className="w-4 h-4 text-amber-300 shrink-0"
                  aria-hidden="true"
                />
              ) : isNotStarted ? (
                <Clock
                  className="w-4 h-4 text-luminous-teal shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="w-4 h-4 text-luminous-teal shrink-0"
                  aria-hidden="true"
                />
              )}
              <span
                className={`font-label text-sm font-semibold ${statusBanner.accentTextClass}`}
              >
                {statusBanner.title}
              </span>
              {(session.startedAt || session.completedAt || session.actualDuration) && (
                <div className="w-full flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-on-night-navy/70 font-code mt-0.5 print:hidden">
                  {session.startedAt && (
                    <span>
                      Inicio:{' '}
                      {new Date(session.startedAt).toLocaleString('es-CR', {
                        dateStyle: 'short',
                        timeStyle: 'medium',
                      })}
                    </span>
                  )}
                  {session.completedAt && (
                    <span>
                      Fin:{' '}
                      {new Date(session.completedAt).toLocaleString('es-CR', {
                        dateStyle: 'short',
                        timeStyle: 'medium',
                      })}
                    </span>
                  )}
                  {session.actualDuration && (
                    <span>
                      Duración: {session.actualDuration}
                      {session.timeMode
                        ? ` (${
                            session.timeMode === 'open'
                              ? 'Abierto'
                              : session.timeMode === 'stopwatch'
                                ? 'Cronómetro'
                                : `Límite ${session.timeLimitMinutes ?? ''} min`
                          })`
                        : ''}
                    </span>
                  )}
                </div>
              )}
            </div>
            <p className="font-body text-sm text-on-night-navy/90">
              {statusBanner.subtitle}
            </p>
            <p className="font-body text-xs text-on-night-navy/75">
              Infinity Talent by Novanty CR — Por Andrey Rodríguez · Datos ficticios de demostración · Ley N.° 8968 (Costa Rica).
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
            <span
              className={`font-code text-[13px] font-semibold tabular-nums ${statusBanner.accentTextClass}`}
            >
              {statusBanner.statusLabel}
            </span>
            <div className="w-44 h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  isPartial ? 'bg-amber-300' : 'bg-luminous-teal'
                }`}
                style={{ width: `${Math.max(progressPct, isNotStarted ? 4 : 8)}%` }}
              />
            </div>
          </div>
        </section>

        {/* Report Mode Switcher: Vista completa vs. Modo Coaching / Desarrollo */}
        <section
          aria-label="Modo de visualización del informe"
          className="bg-surface-card border border-outline-subtle rounded-xl p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print"
        >
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-xs font-semibold text-on-surface">
              Enfoque del informe
            </span>
            <p className="font-body text-xs sm:text-[13px] text-text-secondary">
              {viewMode === 'coaching'
                ? 'Vista 1 a 1 lista para compartir con el colaborador: muestra fortalezas, radar comparativo y plan de formación.'
                : 'Vista ejecutiva completa para líderes y RR. HH.: incluye detalle por módulo, entrevista y contexto Shield.'}
            </p>
          </div>
          <div
            role="tablist"
            aria-label="Modo de informe"
            className="inline-grid grid-cols-2 sm:flex items-center p-1 rounded-lg bg-surface border border-outline-subtle gap-1 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'complete'}
              onClick={() => {
                setViewMode('complete');
                setOpenGuideId(null);
              }}
              className={`min-h-[38px] px-3.5 rounded-md font-label text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'complete'
                  ? 'bg-night-navy text-white shadow-xs'
                  : 'text-on-surface/80 hover:text-on-surface'
              }`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Vista completa</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'coaching'}
              onClick={() => {
                setViewMode('coaching');
                setOpenGuideId(null);
              }}
              className={`min-h-[38px] px-3.5 rounded-md font-label text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'coaching'
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'text-on-surface/80 hover:text-primary'
              }`}
            >
              <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Modo Coaching / Desarrollo</span>
            </button>
          </div>
        </section>

        {viewMode === 'coaching' && (
          <div
            role="status"
            className="bg-primary-container/50 border border-primary/30 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-on-primary-container"
          >
            <span className="font-medium">
              <strong>Modo Coaching / Desarrollo activo:</strong> Se muestran únicamente fortalezas, radar comparativo y plan de formación. Las notas de selección, preguntas de entrevista y registros técnicos Shield permanecen ocultos para sesión 1 a 1.
            </span>
          </div>
        )}

        {/* Participant Header & Methodological Frame */}
        <section className="group bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 print-flat">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-[#2dd4bf]" />
            </div>
            <div className="flex flex-col gap-1.5 min-w-0">
              <span className="font-label text-xs font-semibold text-primary">
                {viewMode === 'coaching'
                  ? 'Infinity Analytics · Informe de Coaching y Desarrollo (Sesión 1 a 1)'
                  : 'Infinity Analytics · Informe descriptivo para líderes y selección'}
              </span>
              <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                {session.participantAlias} · {session.profileName}
              </h2>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-xs sm:text-sm text-text-secondary">
                <span className="font-code font-semibold text-on-surface tabular-nums">
                  {session.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{session.dateLabel}</span>
                <span aria-hidden="true">·</span>
                <span>
                  Batería asignada ({resolvedModules.length}):{' '}
                  <strong className="font-code text-on-surface">
                    {resolvedModules.map((m) => m.code).join(', ')}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>Modalidad: {session.aiMode}</span>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-outline-subtle rounded-lg p-3.5 lg:max-w-sm shrink-0">
            <p className="font-body text-xs leading-5 text-text-secondary">
              <strong className="text-on-surface">Uso responsable:</strong> Este
              informe clasifica evidencia en bandas descriptivas de desarrollo y
              no emite etiquetas binarias («apto/no apto»), rankings ni
              decisiones automatizadas.
            </p>
          </div>
        </section>

        {/* BLOQUE 1: Resumen Ejecutivo / Fortalezas (visible en ambos modos; enfocado en fortalezas en Coaching) */}
        <section
          aria-labelledby="heading-resumen"
          className="bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col gap-5 print-flat print-avoid-break"
        >
          <div className="flex flex-wrap items-start sm:items-center justify-between gap-3">
            <div>
              <h3
                id="heading-resumen"
                className="font-title text-lg font-bold text-on-surface"
              >
                {viewMode === 'coaching'
                  ? '1. Fortalezas observadas y enfoque de crecimiento'
                  : '1. Resumen ejecutivo'}
              </h3>
              <p className="font-body text-xs text-text-secondary mt-0.5">
                {viewMode === 'coaching'
                  ? 'Base positiva para conversación 1 a 1 centrada en talento y oportunidades de desarrollo'
                  : 'Lectura rápida para jefatura y talento humano'}
              </p>
            </div>
            <ReadGuideButton
              id="resumen"
              openId={openGuideId}
              onToggle={toggleGuide}
              title="Cómo leer el resumen y las bandas"
              body="Este bloque resume el avance real y destaca el punto más fuerte junto con el foco prioritario. Las cuatro bandas descriptivas indican madurez de desarrollo y nunca equivalen a «aprobado/reprobado»."
            />
          </div>

          {viewMode === 'coaching' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-primary-container/35 border border-primary/25 rounded-xl p-4 flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-primary">
                  Fortalezas clave a potenciar
                </span>
                <p className="font-body text-sm sm:text-[15px] leading-6 text-on-surface">
                  {session.strengths}
                </p>
              </div>
              <div className="bg-surface border border-outline-subtle rounded-xl p-4 flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-link">
                  Oportunidad principal de crecimiento
                </span>
                <p className="font-body text-sm sm:text-[15px] leading-6 text-on-surface/90">
                  {session.devActions}
                </p>
              </div>
            </div>
          ) : (
            <p className="font-body text-sm sm:text-[15px] leading-7 text-on-surface/90 max-w-4xl">
              {executiveSummaryText}
            </p>
          )}

          {/* 4-column executive summary strip (hairline dividers, tabular numerals) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-outline-subtle">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs text-text-secondary">
                Avance de batería
              </span>
              <span className="font-headline text-lg font-bold text-on-surface tabular-nums">
                {completedModules} de {totalModules} módulos
              </span>
              <span className="font-body text-xs text-text-secondary tabular-nums">
                {isPartial
                  ? `Pendiente: ${pendingModules.map((m) => m.code).join(', ')}`
                  : isNotStarted
                    ? 'Sesión aún sin iniciar'
                    : '100% de instrumentos aplicados'}
              </span>
            </div>

            <div className="flex flex-col gap-1 sm:border-l sm:border-outline-subtle sm:pl-4">
              <span className="font-label text-xs text-text-secondary">
                Alineación a referencia esperada
              </span>
              <span className="font-headline text-lg font-bold text-on-surface tabular-nums">
                {evaluatedModules.length > 0
                  ? `${alignedOrAboveCount} de ${evaluatedModules.length} evaluados`
                  : 'Sin datos aún'}
              </span>
              <span className="font-body text-xs text-text-secondary">
                {evaluatedModules.length > 0
                  ? 'En nivel esperado o superior'
                  : 'Disponible al completar módulos'}
              </span>
            </div>

            <div className="flex flex-col gap-1 lg:border-l lg:border-outline-subtle lg:pl-4">
              <span className="font-label text-xs text-text-secondary">
                Fortaleza principal observada
              </span>
              <span className="font-headline text-base font-bold text-primary truncate">
                {strongestModule
                  ? strongestModule.name.replace(/^[A-Z]\d+\s*·\s*/, '')
                  : 'Pendiente de aplicación'}
              </span>
              <span className="font-code text-xs text-text-secondary tabular-nums">
                {strongestModule && strongestModule.scoreScale5 !== null
                  ? `${strongestModule.scoreScale5.toFixed(1)} / 5.0 · ${strongestModule.band}`
                  : 'Sin puntuación registrada'}
              </span>
            </div>

            <div className="flex flex-col gap-1 sm:border-l sm:border-outline-subtle sm:pl-4">
              <span className="font-label text-xs text-text-secondary">
                Foco prioritario de seguimiento
              </span>
              <span className="font-headline text-base font-bold text-warning truncate">
                {priorityFocusModule
                  ? priorityFocusModule.name.replace(/^[A-Z]\d+\s*·\s*/, '')
                  : 'Sin pendientes'}
              </span>
              <span className="font-code text-xs text-text-secondary tabular-nums">
                {priorityFocusModule
                  ? priorityFocusModule.pending
                    ? `Módulo ${priorityFocusModule.code} pendiente`
                    : `${priorityFocusModule.scoreScale5?.toFixed(1)} vs. ${priorityFocusModule.expectedScale5.toFixed(1)} esperado`
                  : '—'}
              </span>
            </div>
          </div>

          {/* Reference Band Legend — Semáforo luminoso */}
          <div className="bg-[#0b1323]/80 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 flex flex-wrap items-center gap-2.5 shadow-[0_0_24px_rgba(6,182,212,0.08)]">
            <div className="flex items-center gap-1.5 mr-1">
              <span className="font-label text-xs font-semibold tracking-wide text-slate-200">
                Escala de bandas descriptivas:
              </span>
              <span className="text-[11px] text-slate-400">(Aplicable a cada prueba)</span>
            </div>
            {(
              [
                {
                  band: 'Inicial / Requiere fortalecimiento' as DescriptiveBand,
                  cls: 'bg-rose-500/12 border-rose-400/50 text-rose-300 shadow-[0_0_14px_rgba(244,63,94,0.28)] hover:shadow-[0_0_22px_rgba(244,63,94,0.45)]',
                  dot: 'bg-rose-400',
                  delay: '0s',
                  Icon: AlertCircle,
                },
                {
                  band: 'Básico / En desarrollo' as DescriptiveBand,
                  cls: 'bg-amber-500/12 border-amber-400/50 text-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.28)] hover:shadow-[0_0_22px_rgba(245,158,11,0.45)]',
                  dot: 'bg-amber-400',
                  delay: '0.35s',
                  Icon: ArrowUpRight,
                },
                {
                  band: 'Adecuado / Esperado' as DescriptiveBand,
                  cls: 'bg-emerald-500/12 border-emerald-400/50 text-emerald-300 shadow-[0_0_14px_rgba(16,185,129,0.3)] hover:shadow-[0_0_22px_rgba(16,185,129,0.5)]',
                  dot: 'bg-emerald-400',
                  delay: '0.7s',
                  Icon: CheckCircle2,
                },
                {
                  band: 'Destacado / Fortaleza' as DescriptiveBand,
                  cls: 'bg-teal-500/15 border-teal-300/60 text-teal-200 shadow-[0_0_16px_rgba(45,212,191,0.38)] hover:shadow-[0_0_26px_rgba(45,212,191,0.6)]',
                  dot: 'bg-teal-300',
                  delay: '1.05s',
                  Icon: Sparkles,
                },
              ]
            ).map((item, idx) => (
              <React.Fragment key={item.band}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-slate-500 text-xs select-none">
                    →
                  </span>
                )}
                <span
                  className={`group relative overflow-hidden rounded-xl px-3 py-1.5 text-xs font-semibold flex items-center gap-2 border transition-all duration-300 hover:scale-[1.04] cursor-default ${item.cls}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  />
                  <item.Icon
                    className="w-3.5 h-3.5 shrink-0 animate-pulse motion-reduce:animate-none"
                    style={{ animationDelay: item.delay }}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{item.band}</span>
                </span>
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* BLOQUE 2: Tabla / Lista detallada por módulo (oculta en Modo Coaching) */}
        {viewMode === 'complete' && (
        <section
          aria-labelledby="heading-modulos"
          className="bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col gap-4 print-flat"
        >
          <div className="flex flex-wrap items-start sm:items-center justify-between gap-3">
            <div>
              <h3
                id="heading-modulos"
                className="font-title text-lg font-bold text-on-surface"
              >
                2. Detalle por módulo asignado ({resolvedModules.length} de{' '}
                {resolvedModules.length})
              </h3>
              <p className="font-body text-xs sm:text-sm text-text-secondary mt-0.5">
                Se listan todos los instrumentos configurados para {session.profileName}, con su unidad explícita, banda descriptiva, nivel esperado del puesto e impacto práctico.
              </p>
            </div>
            <ReadGuideButton
              id="modulos"
              openId={openGuideId}
              onToggle={toggleGuide}
              title="Cómo leer la tabla de módulos"
              body="Compara la barra de color contra la línea vertical oscura (nivel esperado del puesto). La línea «Impacto en el puesto» traduce cada resultado a acciones cotidianas de acompañamiento."
            />
          </div>

          {/* Desktop Executive Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-subtle text-[13px] font-label font-semibold text-on-surface/80">
                  <th className="py-3 pr-4 w-[21%]">Módulo</th>
                  <th className="py-3 px-3 w-[19%]">Puntaje y avance</th>
                  <th className="py-3 px-3 w-[16%]">Nivel esperado</th>
                  <th className="py-3 px-3 w-[16%]">Banda descriptiva</th>
                  <th className="py-3 pl-3 w-[28%]">
                    Interpretación práctica en el trabajo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-subtle align-top">
                {resolvedModules.map((metric) => {
                  const st = bandVisualStyle(metric.band);
                  const cmp = compareToExpected(
                    metric.pending ? null : metric.scoreScale5,
                    metric.expectedScale5
                  );
                  const expectedPct = Math.min(
                    100,
                    Math.max(0, (metric.expectedScale5 / 5) * 100)
                  );
                  return (
                    <tr
                      key={metric.code}
                      className={metric.pending ? 'bg-surface/60' : 'hover:bg-surface/40 transition-colors'}
                    >
                      <td className="py-4 pr-4">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-title text-[15px] font-semibold text-on-surface">
                            {metric.name}
                          </span>
                          <span className="font-code text-[13px] text-on-surface/75">
                            Código {metric.code}
                            {metric.pending ? ' · Pendiente' : ' · Aplicado'}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-baseline justify-between gap-2">
                            {!metric.pending && metric.scoreScale5 !== null ? (
                              <div>
                                <span className="font-code text-lg font-bold text-[#2dd4bf] tabular-nums">
                                  {metric.scoreScale5.toFixed(1)} / 5.0
                                </span>
                                <span className="block font-body text-[11px] text-slate-400">
                                  Resultado actual
                                </span>
                              </div>
                            ) : (
                              <span className="font-code text-[13px] font-semibold text-slate-300 tabular-nums">
                                {metric.scoreLabel}
                              </span>
                            )}
                          </div>

                          {/* Barra de escala de alto contraste con marcador dorado */}
                          <div className="pt-5">
                            <div
                              className="relative w-full h-2 bg-slate-800/80 rounded-full"
                              title={`Referencia esperada del puesto: ${metric.expectedScale5.toFixed(1)} / 5.0`}
                            >
                              {!metric.pending && (
                                <div
                                  className="relative h-full rounded-full bg-gradient-to-r from-teal-500 to-[#2dd4bf] shadow-[0_0_10px_rgba(45,212,191,0.5)] transition-all duration-700"
                                  style={{ width: `${Math.min(100, Math.max(0, metric.percentage))}%` }}
                                >
                                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#2dd4bf] shadow-[0_0_8px_#2dd4bf]" />
                                </div>
                              )}
                              <span
                                aria-hidden="true"
                                className="absolute -top-1 -bottom-1 w-[2px] bg-[#fbbf24] rounded-full shadow-[0_0_8px_rgba(251,191,36,0.7)]"
                                style={{ left: `${expectedPct}%` }}
                              >
                                <span className="absolute -top-5 -translate-x-1/2 whitespace-nowrap bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-[0_0_8px_rgba(245,158,11,0.3)]">
                                  Ref: {metric.expectedScale5.toFixed(1)}
                                </span>
                              </span>
                            </div>
                            <div className="flex justify-between text-[9px] font-code text-slate-500 mt-1">
                              <span>1</span>
                              <span>2</span>
                              <span>3</span>
                              <span>4</span>
                              <span>5</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-300">
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#2dd4bf]" />
                              Resultado actual ({metric.scoreScale5 !== null ? metric.scoreScale5.toFixed(1) : '—'})
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#fbbf24]" />
                              Referencia ({metric.expectedScale5.toFixed(1)})
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex flex-col items-start gap-1.5">
                          <span className="font-code text-[13px] font-semibold text-white tabular-nums">
                            {metric.expectedLabel}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums border ${
                              cmp.icon === 'up' || cmp.icon === 'aligned'
                                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25'
                                : cmp.icon === 'down'
                                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/25'
                                  : 'bg-white/5 text-slate-300 border-white/15'
                            }`}
                          >
                            {cmp.icon === 'up' && (
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            )}
                            {cmp.icon === 'down' && (
                              <ArrowDownRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            )}
                            {cmp.icon === 'aligned' && (
                              <Minus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            )}
                            {cmp.icon === 'pending' && (
                              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            )}
                            <span>
                              {cmp.label}
                              {cmp.deltaText !== '—' ? ` (${cmp.deltaText})` : ''}
                            </span>
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-3">
                        <div className="flex flex-col items-start gap-2">
                          <span className="inline-block bg-teal-500/10 border border-teal-400/40 text-teal-300 font-semibold text-xs px-3 py-1.5 rounded-xl shadow-[0_0_12px_rgba(45,212,191,0.2)]">
                            {metric.band}
                          </span>
                          {!metric.pending && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                              {metric.band.includes('desarrollo')
                                ? 'Ajuste Medio'
                                : 'Ajuste Satisfactorio'}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-4 pl-3">
                        <p className="font-body text-sm leading-6 text-slate-200">
                          {metric.practicalInterpretation.replace(
                            /\s*\(Evaluación de desarrollo en versión piloto\)/gi,
                            ''
                          )}
                        </p>
                        <p className="mt-2 pt-2 border-t border-white/10 font-body text-[13px] leading-5 text-teal-200/90">
                          <strong className="font-label font-semibold text-teal-300">
                            Impacto en el puesto:
                          </strong>{' '}
                          {buildJobImpactLine(metric, session.profileName)}
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile & Tablet Stacked Module Rows */}
          <div className="lg:hidden divide-y divide-outline-subtle border-t border-outline-subtle">
            {resolvedModules.map((metric) => {
              const st = bandVisualStyle(metric.band);
              const cmp = compareToExpected(
                metric.pending ? null : metric.scoreScale5,
                metric.expectedScale5
              );
              const expectedPct = Math.min(
                100,
                Math.max(0, (metric.expectedScale5 / 5) * 100)
              );
              return (
                <div key={metric.code} className="py-4 flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-title text-sm font-bold text-on-surface">
                        {metric.name}
                      </h4>
                      <span className="font-code text-xs text-text-secondary tabular-nums">
                        {metric.scoreLabel}
                        {!metric.pending && metric.scoreScale5 !== null
                          ? ` (${metric.scoreScale5.toFixed(1)} / 5.0)`
                          : ''}
                      </span>
                    </div>
                    <span
                      className={`inline-block px-2.5 py-1 rounded text-xs font-label font-semibold ${st.badgeClass}`}
                    >
                      {metric.band}
                    </span>
                  </div>

                  <div className="relative w-full h-2.5 bg-surface rounded-full border border-outline-subtle">
                    {!metric.pending && (
                      <div
                        className={`h-full rounded-full ${st.barClass}`}
                        style={{ width: `${Math.min(100, Math.max(0, metric.percentage))}%` }}
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 bottom-[-4px] w-[2px] bg-night-navy rounded-full"
                      style={{ left: `${expectedPct}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-body text-text-secondary">
                      Nivel esperado:{' '}
                      <strong className="font-code text-on-surface tabular-nums">
                        {metric.expectedLabel}
                      </strong>
                    </span>
                    <span className={`font-label font-semibold tabular-nums ${cmp.toneClass}`}>
                      {cmp.label}
                      {cmp.deltaText !== '—' ? ` (${cmp.deltaText})` : ''}
                    </span>
                  </div>

                  <p className="font-body text-xs sm:text-sm leading-5 text-text-secondary">
                    {metric.practicalInterpretation}
                  </p>
                  <p className="pt-2 border-t border-outline-subtle/70 font-body text-xs sm:text-[13px] leading-5 text-on-surface/90">
                    <strong className="font-label font-semibold text-primary">
                      Impacto en el puesto:
                    </strong>{' '}
                    {buildJobImpactLine(metric, session.profileName)}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
        )}

        {/* BLOQUE 3: Gráfico de Radar Comparativo (Actual vs. Referencia esperada) */}
        <section
          aria-labelledby="heading-radar"
          className="bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col gap-5 print-flat print-avoid-break"
        >
          <div className="flex flex-wrap items-start sm:items-center justify-between gap-3">
            <div>
              <h3
                id="heading-radar"
                className="font-title text-lg font-bold text-on-surface"
              >
                {viewMode === 'coaching' ? '2.' : '3.'} Radar comparativo: resultado actual vs. referencia esperada del puesto
              </h3>
              <p className="font-body text-xs sm:text-sm text-text-secondary mt-0.5">
                Escala descriptiva 1 a 5. Permite visualizar de inmediato brechas formativas y fortalezas por dimensión.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ReadGuideButton
                id="radar"
                openId={openGuideId}
                onToggle={toggleGuide}
                title="Cómo leer el radar comparativo"
                body="El área turquesa refleja el resultado actual y la línea punteada azul muestra la referencia esperada del puesto. Donde la figura supera la línea hay fortalezas claras; donde queda adentro se enfocan las acciones de desarrollo."
              />
            </div>
          </div>

          {/* Dual-area legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-label font-medium text-on-surface">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-200">
                <span
                  aria-hidden="true"
                  className="w-3.5 h-2 rounded-sm bg-teal-400/35 border-2 border-[#2dd4bf] inline-block"
                />
                Resultado actual
              </span>
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-200">
                <span
                  aria-hidden="true"
                  className="w-3.5 h-2 rounded-sm bg-amber-400/20 border-2 border-dashed border-[#fbbf24] inline-block"
                />
                Referencia esperada del puesto
              </span>
            </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 flex items-center justify-center py-2">
              <RadarChart
                labels={session.radarLabels}
                primaryValues={session.radarValues}
                secondaryValues={expectedRadar}
                fontSize={15}
                ariaLabel={`Gráfico radar comparativo de resultado actual frente a referencia esperada para ${session.participantAlias}`}
              />
            </div>

            {/* Companion comparative dimension breakdown */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              <span className="font-label text-[13px] font-semibold text-on-surface/80">
                Lectura comparativa por dimensión (escala 1–5)
              </span>
              <div className="divide-y divide-outline-subtle border-t border-b border-outline-subtle">
                {radarRows.map((row) => {
                  const st = bandVisualStyle(row.band);
                  return (
                    <div
                      key={row.label}
                      className="py-3 flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-sm font-semibold text-on-surface">
                          {row.label}
                        </span>
                        <span className="font-code text-[13px] tabular-nums text-on-surface">
                          <strong className={row.isDimPending ? 'text-text-secondary' : 'text-primary'}>
                            {row.isDimPending ? 'Pend.' : row.actual.toFixed(1)}
                          </strong>
                          <span className="text-amber-300 font-semibold">
                            {' '}
                            / esp. {row.expected.toFixed(1)}
                          </span>
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded text-xs font-label font-semibold ${st.badgeClass}`}
                        >
                          {row.band}
                        </span>
                        <span
                          className={`font-label text-[13px] font-semibold tabular-nums ${row.cmp.toneClass}`}
                        >
                          {row.cmp.label}
                          {row.cmp.deltaText !== '—' ? ` (${row.cmp.deltaText})` : ''}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              {isPartial && (
                <p className="font-body text-[13px] text-warning pt-1">
                  Las dimensiones marcadas como «Pend.» reflejan módulos aún no aplicados y no representan bajo desempeño.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* BLOQUE 4: Plan de formación y desarrollo sugerido (3 acciones priorizadas) */}
        <section
          aria-labelledby="heading-plan"
          className="bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col gap-5 print-flat print-avoid-break"
        >
          <div className="flex flex-wrap items-start sm:items-center justify-between gap-3">
            <div>
              <h3
                id="heading-plan"
                className="font-title text-lg font-bold text-on-surface"
              >
                {viewMode === 'coaching' ? '3.' : '4.'} Plan de formación y desarrollo sugerido
              </h3>
              <p className="font-body text-xs sm:text-sm text-text-secondary mt-0.5">
                Tres acciones concretas y priorizadas para acompañar el crecimiento en los primeros 30 a 90 días.
              </p>
            </div>
            <ReadGuideButton
              id="plan"
              openId={openGuideId}
              onToggle={toggleGuide}
              title="Cómo usar el plan de formación"
              body="Acuerda en una reunión 1 a 1 máximo dos hábitos prácticos de estas tres acciones y revisa avances a 30 días. Empieza por la Prioridad alta sin descuidar la acción de Potenciar fortalezas."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {developmentPlan.map((item, idx) => {
              const ps = priorityStyle(item.priority);
              return (
                <article
                  key={`${item.priority}-${idx}`}
                  className={`rounded-xl border p-4 sm:p-5 flex flex-col gap-3 ${ps.surfaceClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded text-xs font-label font-semibold ${ps.labelClass}`}
                    >
                      {item.priority}
                    </span>
                    <span className="font-code text-xs font-semibold text-text-secondary tabular-nums">
                      Acción {ps.stepNum}
                    </span>
                  </div>

                  <h4 className="font-title text-sm sm:text-base font-bold text-on-surface leading-snug">
                    {item.skill}
                  </h4>

                  <div className="flex flex-col gap-2 text-xs sm:text-sm leading-5 text-text-secondary flex-1">
                    <p>
                      <strong className="text-on-surface">Qué reforzar:</strong>{' '}
                      {item.action}
                    </p>
                    <p className="pt-2 border-t border-outline-subtle">
                      <strong className="text-on-surface">Cómo aplicarlo:</strong>{' '}
                      {item.howToApply}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* BLOQUE 5: Guía breve para entrevista (oculta en Modo Coaching) */}
        {viewMode === 'complete' && (
        <section
          aria-labelledby="heading-entrevista"
          className="bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col gap-5 print-flat print-avoid-break"
        >
          <div className="flex flex-wrap items-start sm:items-center justify-between gap-3">
            <div>
              <h3
                id="heading-entrevista"
                className="font-title text-lg font-bold text-on-surface"
              >
                5. Guía breve para entrevista estructurada
              </h3>
              <p className="font-body text-xs sm:text-sm text-text-secondary mt-0.5">
                Tres preguntas situacionales diseñadas para profundizar en los puntos en desarrollo o módulos pendientes mediante conversación humana.
              </p>
            </div>
            <ReadGuideButton
              id="entrevista"
              openId={openGuideId}
              onToggle={toggleGuide}
              title="Cómo aplicar las preguntas de entrevista"
              body="Usa estas preguntas para pedir ejemplos reales del pasado reciente (método STAR). Escucha hechos concretos y contrasta con el apartado «Qué observar» antes de formar tu criterio."
            />
          </div>

          <ol className="divide-y divide-outline-subtle border-t border-outline-subtle">
            {interviewGuide.map((item, idx) => (
              <li
                key={`${item.focus}-${idx}`}
                className="py-4 first:pt-4 last:pb-1 flex flex-col sm:flex-row gap-3 sm:gap-5"
              >
                <span className="font-code text-sm font-bold text-primary tabular-nums shrink-0 pt-0.5">
                  0{idx + 1}.
                </span>
                <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                  <span className="font-label text-xs font-semibold text-text-secondary">
                    {item.focus}
                  </span>
                  <p className="font-body text-sm sm:text-[15px] font-medium text-on-surface leading-6">
                    «{item.question}»
                  </p>
                  <p className="font-body text-xs sm:text-sm text-text-secondary leading-5">
                    <strong className="text-on-surface">Qué observar:</strong>{' '}
                    {item.whatToObserve}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        )}

        {/* Sección SEPARADA al final: Infinity Talent Shield — Condiciones de sesión (oculta en Modo Coaching) */}
        {viewMode === 'complete' && (
        <section
          id="shield"
          aria-labelledby="heading-shield"
          className="group bg-shield-container/50 border border-shield/35 rounded-xl p-5 sm:p-6 flex flex-col gap-4 mt-2 print-flat print-avoid-break"
        >
          <div className="flex flex-wrap items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <AnimatedBrandIcon name="shield" size="md" />
              <div>
                <h3
                  id="heading-shield"
                  className="font-title text-lg font-bold text-on-surface"
                >
                  Infinity Talent Shield — Condiciones de sesión
                </h3>
                <p className="font-body text-xs text-text-secondary">
                  Sección separada e independiente de las puntuaciones descriptivas
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ReadGuideButton
                id="shield"
                openId={openGuideId}
                onToggle={toggleGuide}
                title="Cómo interpretar Shield"
                body="Esta sección solo documenta condiciones técnicas (pausas, reconexiones o modalidad de IA) para dar contexto justo. Nunca descuenta puntos ni emite sospechas automáticas."
              />
              <span className="font-label text-xs font-semibold text-on-shield-container px-2.5 py-1 rounded bg-surface-card border border-shield/30">
                {session.shieldBadge}
              </span>
            </div>
          </div>

          <p className="font-body text-sm text-text-secondary">
            Estado descriptivo:{' '}
            <strong className="text-on-surface">{session.shieldSummary}</strong>.
            No se utiliza cámara, micrófono, geolocalización ni probabilidades de
            fraude. Los eventos técnicos registrados no alteran ni penalizan
            puntuaciones; solo aportan contexto para revisión humana.
          </p>

          <div className="bg-surface-card border border-outline-subtle rounded-lg p-4 text-sm text-on-surface flex flex-col gap-2">
            <p>
              <strong>Secuencia factual (demo):</strong> {session.sequenceSummary}
            </p>
            <p>
              <strong>Nota del participante:</strong> {session.participantNote}
            </p>
            <p>
              <strong>Revisión humana actual:</strong> {session.reviewerNote}
            </p>
          </div>

          {/* Bitácora cronológica */}
          <div className="flex flex-col gap-2">
            <h4 className="font-label text-xs font-semibold text-on-surface">
              Bitácora cronológica de eventos de sesión
            </h4>
            <div className="divide-y divide-outline-subtle bg-surface-card border border-outline-subtle rounded-lg px-4">
              {session.shieldEvents.map((ev, i) => (
                <div
                  key={`${ev.timestamp}-${i}`}
                  className="py-3 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm"
                >
                  <span className="font-code text-xs text-primary font-semibold tabular-nums shrink-0 w-14">
                    {ev.timestamp}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 min-w-0">
                    <span className="font-medium text-on-surface">
                      {ev.label}
                    </span>
                    <span className="hidden sm:inline text-outline">·</span>
                    <span className="text-text-secondary text-xs sm:text-sm">
                      {ev.detail}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario de nota contextual humana */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSaveReviewerNote(session.code, noteDraft.trim());
            }}
            className="flex flex-col gap-2.5 pt-2 no-print"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-sm font-medium text-on-surface">
                Documentar contexto de revisión humana
              </span>
              <textarea
                rows={2}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Agrega observaciones contextuales sin emitir etiquetas automáticas..."
                className="p-3 rounded-md border border-outline bg-surface-card text-sm focus:border-shield focus:outline-none"
              />
            </label>
            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[40px] px-4 rounded-md bg-shield text-on-shield font-label text-sm font-semibold inline-flex items-center gap-2 hover:opacity-95 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Guardar nota de revisión
              </button>
            </div>
          </form>
        </section>
        )}

        <section
          aria-label="Nota metodológica"
          className="bg-surface-card border border-outline-subtle rounded-xl p-4 sm:p-5 text-xs text-text-secondary leading-5 print:border-slate-300 print:bg-slate-50 print:text-slate-700"
        >
          <p>
            <strong className="text-on-surface print:text-slate-900">Nota metodológica:</strong>{' '}
            Este informe constituye un insumo técnico de apoyo para profesionales en gestión de talento y entrevistadores. Permite alinear tendencias de competencias, perfiles y oportunidades de desarrollo, sin sustituir el criterio humano en la toma de decisiones. Procesamiento alineado con los principios de la Ley N.° 8968 de Costa Rica.
          </p>
        </section>
      </main>
    </div>
  );
};
