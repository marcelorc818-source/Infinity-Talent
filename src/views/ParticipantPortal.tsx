import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  PauseCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { AppRoute, DemoQuestion, EvaluationSession } from '../types/infinity';
import { DEMO_QUESTIONS, calcModulesMinutes } from '../data/infinityData';
import { BIG_FIVE_ITEMS } from '../utils/scoringEngine';
import { BrandMark } from '../components/BrandMark';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';
import {
  clearParticipantProgress,
  loadParticipantProgress,
  saveParticipantProgress,
} from '../utils/sessionStorage';

interface ParticipantPortalProps {
  sessions: EvaluationSession[];
  initialCode?: string;
  onCompleteSession: (
    code: string,
    answers: Record<string, number>,
    incidentNote?: string
  ) => void;
  onActiveAssessmentChange?: (active: boolean) => void;
  onNavigate: (route: AppRoute) => void;
  onToast: (msg: string) => void;
}

type PStep = 'code' | 'preview' | 'test' | 'done';

export const ParticipantPortal: React.FC<ParticipantPortalProps> = ({
  sessions,
  initialCode = 'INF-8421-DEMO',
  onCompleteSession,
  onActiveAssessmentChange,
  onNavigate,
  onToast,
}) => {
  const [step, setStep] = useState<PStep>('code');
  const [codeInput, setCodeInput] = useState(() => {
    if (typeof window !== 'undefined') {
      const urlCode = new URLSearchParams(window.location.search).get('code');
      if (urlCode && urlCode.trim()) return urlCode.trim().toUpperCase();
    }
    return initialCode;
  });
  const [codeError, setCodeError] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);

  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({ q1: 1 });
  const [lastSavedLabel, setLastSavedLabel] = useState('Guardado automático activo');
  const [showIncidentModal, setShowIncidentModal] = useState(false);
  const [incidentDraft, setIncidentDraft] = useState('');
  const [incidentLogged, setIncidentLogged] = useState('');
  const [showHelp, setShowHelp] = useState(false);

  // Automatically hide Trinity floating assistant while participant is actively answering
  useEffect(() => {
    onActiveAssessmentChange?.(step === 'test');
    return () => {
      onActiveAssessmentChange?.(false);
    };
  }, [step, onActiveAssessmentChange]);

  const activeSession = sessions.find(
    (s) => s.code.toUpperCase() === codeInput.trim().toUpperCase()
  );
  const resolvedProfileName = activeSession?.profileName || 'Supervisor de personal';
  const resolvedModules = activeSession?.modules || ['W01', 'W03', 'P04', 'F01'];
  const estimatedMinutes = calcModulesMinutes(resolvedModules);
  const aiAllowed = activeSession?.aiMode === 'IA autorizada';

  const activeQuestions: DemoQuestion[] = resolvedModules.includes('P01')
    ? BIG_FIVE_ITEMS.map((item) => ({
        id: `p01_${item.id}`,
        moduleCode: 'P01',
        prompt: item.text,
        options: [
          'Muy en desacuerdo',
          'En desacuerdo',
          'Neutral',
          'De acuerdo',
          'Muy de acuerdo',
        ],
      }))
    : DEMO_QUESTIONS;

  const currentQuestion = activeQuestions[qIdx] || activeQuestions[0];
  const progressPct = Math.round(((qIdx + 1) / activeQuestions.length) * 100);
  const answeredCount = Object.keys(answers).length;

  const handleValidateCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned || cleaned.includes('EXPIR') || !cleaned.startsWith('INF-')) {
      setCodeError(
        'No pudimos validar ese código en demostración. Verifica que esté vigente (ej. INF-8421-DEMO) o solicita uno nuevo a tu organización.'
      );
      return;
    }
    setCodeError('');
    const saved = loadParticipantProgress(cleaned);
    if (saved) {
      setAnswers(saved.answers);
      if (typeof saved.qIdx === 'number' && saved.qIdx >= 0 && saved.qIdx < activeQuestions.length) {
        setQIdx(saved.qIdx);
      }
      setLastSavedLabel('Progreso recuperado automáticamente');
    }
    setStep('preview');
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    const storedValue = questionId.startsWith('p01_') ? optionIdx + 1 : optionIdx;
    setAnswers((prev) => {
      const next = { ...prev, [questionId]: storedValue };
      saveParticipantProgress(codeInput, next, qIdx);
      return next;
    });
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    setLastSavedLabel(`Guardado automático · ${hh}:${mm}:${ss}`);
  };

  const handlePauseAndSave = () => {
    saveParticipantProgress(codeInput, answers, qIdx);
    setLastSavedLabel('Progreso pausado y guardado');
    onToast('Progreso guardado localmente. Puedes retomar tu código cuando desees.');
  };

  const handleFinish = () => {
    const cleaned = codeInput.trim().toUpperCase();
    clearParticipantProgress(cleaned);
    onCompleteSession(
      cleaned,
      answers,
      incidentLogged || undefined
    );
    setStep('done');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Minimal distraction-free top bar */}
      <header className="bg-surface-card border-b border-outline-subtle px-4 sm:px-6 h-16 flex items-center justify-between sticky top-0 z-20">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 min-h-[44px] cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <BrandMark variant="light" width={28} height={16} />
          <span className="font-headline text-sm sm:text-base font-bold text-on-surface">
            Portal Participante
          </span>
        </button>

        <div className="flex items-center gap-2">
          {step === 'test' && (
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-shield bg-shield-container border border-shield/25 px-2.5 py-1.5 rounded-md">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{lastSavedLabel}</span>
              <span className="sm:hidden">Autoguardado</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowHelp(true)}
            className="group min-h-[44px] px-3 rounded-md text-link font-label text-sm font-medium inline-flex items-center gap-1.5 hover:bg-link-container cursor-pointer"
          >
            <AnimatedBrandIcon name="help" size="xs" animated={false} />
            <span>Ayuda</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-5 sm:gap-6 anim-enter">
        {/* PASO 1: Ingreso del código individual */}
        {step === 'code' && (
          <form
            onSubmit={handleValidateCode}
            className="bg-surface-card border border-outline-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="flex items-start gap-3.5">
              <AnimatedBrandIcon name="code" size="md" animated={false} />
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-primary">
                  Acceso individual sin instalación
                </span>
                <h1 className="font-headline text-2xl sm:text-[28px] font-bold text-on-surface leading-tight">
                  Ingresa tu código de invitación
                </h1>
                <p className="font-body text-sm sm:text-[15px] text-on-surface/80 leading-6">
                  Antes de comenzar verás la duración estimada, la modalidad de IA y el aviso de privacidad. Solo tú y el equipo autorizado verán tu sesión.
                </p>
              </div>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-sm font-semibold text-on-surface">
                Código único de demostración
              </span>
              <input
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  setCodeError('');
                }}
                placeholder="INF-8421-DEMO"
                className="min-h-[48px] px-4 rounded-md border border-outline bg-surface font-code text-base font-semibold text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              />
            </label>

            {/* Quick demo code examples */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-label font-medium text-text-secondary">
                Códigos de ejemplo:
              </span>
              {['INF-8421-DEMO', 'INF-3910-DEMO'].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setCodeInput(sample);
                    setCodeError('');
                  }}
                  className={`px-2.5 py-1 rounded border font-code text-xs font-semibold transition-colors cursor-pointer ${
                    codeInput.trim().toUpperCase() === sample
                      ? 'border-primary bg-primary-container text-on-primary-container'
                      : 'border-outline-subtle bg-surface text-on-surface/80 hover:border-primary'
                  }`}
                >
                  {sample}
                </button>
              ))}
            </div>

            {codeError && (
              <div
                role="alert"
                className="p-4 rounded-lg bg-error-container text-on-error-container font-body text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{codeError}</span>
              </div>
            )}

            <button
              type="submit"
              className="min-h-[48px] w-full rounded-md bg-primary text-on-primary hover:bg-on-primary-container transition-colors font-label text-[15px] font-semibold cursor-pointer"
            >
              Continuar
            </button>

            <div className="pt-4 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() =>
                  setCodeError(
                    'No pudimos validar ese código en demostración. Verifica que esté vigente o solicita uno nuevo a tu organización.'
                  )
                }
                className="min-h-[38px] px-3.5 rounded-md border border-outline text-on-surface/75 font-label text-xs font-medium hover:bg-surface cursor-pointer"
              >
                Simular código inválido / expirado
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="font-label text-xs font-medium text-link hover:underline cursor-pointer"
              >
                Volver a portada
              </button>
            </div>
          </form>
        )}

        {/* PASO 2: Pantalla previa clara (Duración, Modalidad IA, Privacidad y Comenzar evaluación) */}
        {step === 'preview' && (
          <section className="bg-surface-card border border-outline-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-5 anim-enter">
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-primary">
                <span className="font-code">{codeInput.trim().toUpperCase()}</span>
                <span aria-hidden="true">·</span>
                <span>{resolvedProfileName}</span>
              </div>
              <h1 className="font-headline text-2xl font-bold text-on-surface">
                Condiciones previas antes de comenzar
              </h1>
              <p className="font-body text-sm text-on-surface/80">
                Revisa el tiempo estimado, las reglas de uso de IA y el aviso de privacidad. Esta sesión es formativa y no toma decisiones automatizadas.
              </p>
            </div>

            {/* Tarjetas clave: Duración + Modalidad IA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-surface border border-outline-subtle rounded-xl p-4 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-primary font-label text-sm font-semibold">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Duración estimada</span>
                </div>
                <p className="font-headline text-xl font-bold text-on-surface tabular-nums">
                  ~{estimatedMinutes} minutos
                </p>
                <p className="font-body text-[13px] text-on-surface/75">
                  {resolvedModules.length} módulos ({resolvedModules.join(', ')}) · Puedes pausar y guardar.
                </p>
              </div>

              <div
                className={`border rounded-xl p-4 flex flex-col gap-1.5 ${
                  aiAllowed
                    ? 'bg-future-container/45 border-future/30'
                    : 'bg-shield-container/50 border-shield/30'
                }`}
              >
                <div
                  className={`flex items-center gap-2 font-label text-sm font-semibold ${
                    aiAllowed ? 'text-future' : 'text-shield'
                  }`}
                >
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Modalidad de IA</span>
                </div>
                <p className="font-headline text-lg font-bold text-on-surface">
                  {aiAllowed ? 'IA permitida (autorizada)' : 'IA no permitida (autónoma)'}
                </p>
                <p className="font-body text-[13px] text-on-surface/80">
                  {aiAllowed
                    ? 'Puedes usar herramientas de IA declarando su apoyo y verificando el resultado.'
                    : 'Responde de forma individual sin asistentes de IA ni buscadores externos.'}
                </p>
              </div>
            </div>

            {/* Aviso de privacidad y Shield */}
            <div className="bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 flex flex-col gap-3 text-sm text-on-surface/85">
              <div className="flex items-center gap-2 font-title font-semibold text-on-surface">
                <ShieldCheck className="w-4 h-4 text-shield shrink-0" aria-hidden="true" />
                <span>Aviso de privacidad e Infinity Talent Shield</span>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-[13px] sm:text-sm leading-6">
                <li>
                  <strong className="text-on-surface">Finalidad formativa:</strong> Tus respuestas orientan entrevistas humanas y planes de desarrollo; no generan rankings ni etiquetas de «apto/no apto».
                </li>
                <li>
                  <strong className="text-on-surface">Cero vigilancia invasiva:</strong> No solicitamos cédula, cámara, micrófono ni geolocalización (principios de la Ley N.° 8968 de Costa Rica).
                </li>
                <li>
                  <strong className="text-on-surface">Contexto justo:</strong> Una pausa o caída de red nunca te penaliza; podrás reportar cualquier interrupción desde la evaluación.
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="self-start font-label text-[13px] font-semibold text-link hover:underline cursor-pointer"
              >
                Leer política de privacidad completa
              </button>
            </div>

            <label className="flex items-start gap-3 p-4 bg-surface border border-outline-subtle rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-primary focus:ring-primary shrink-0"
              />
              <span className="font-body text-sm text-on-surface">
                He leído el aviso de privacidad, comprendo la modalidad de IA ({aiAllowed ? 'permitida' : 'no permitida'}) y otorgo mi consentimiento informado para iniciar.
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep('code')}
                className="min-h-[48px] rounded-lg border border-outline text-on-surface hover:bg-surface font-label text-sm font-semibold cursor-pointer"
              >
                Atrás
              </button>
              <button
                type="button"
                disabled={!consentChecked}
                onClick={() => setStep('test')}
                className="min-h-[48px] rounded-lg bg-primary text-on-primary hover:bg-on-primary-container font-label text-[15px] font-semibold disabled:opacity-45 cursor-pointer"
              >
                Comenzar evaluación
              </button>
            </div>
          </section>
        )}

        {/* PASO 3: Vista móvil-first de una pregunta por pantalla (Trinity oculto automáticamente) */}
        {step === 'test' && (
          <section className="flex flex-col gap-4 sm:gap-5 anim-enter">
            {/* Sticky progress & visual auto-save bar */}
            <div className="bg-surface-card border border-outline-subtle rounded-xl p-3.5 sm:p-4 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-code text-xs sm:text-sm font-bold text-primary bg-primary-container/60 px-2 py-0.5 rounded tabular-nums">
                    {currentQuestion.moduleCode}
                  </span>
                  <span className="font-label text-sm font-semibold text-on-surface tabular-nums">
                    Pregunta {qIdx + 1} de {activeQuestions.length}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-code text-xs font-semibold text-primary tabular-nums">
                    {progressPct}%
                  </span>
                  <span className="hidden sm:inline text-outline" aria-hidden="true">·</span>
                  <span className="font-label text-xs font-medium text-on-surface/75">
                    {aiAllowed ? 'IA permitida' : 'Sin IA (Autónoma)'}
                  </span>
                </div>
              </div>

              <div
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Progreso de la evaluación: pregunta ${qIdx + 1} de ${activeQuestions.length}`}
                className="w-full h-2.5 bg-outline-subtle/75 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs text-text-secondary">
                <span className="inline-flex items-center gap-1.5 text-shield font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{lastSavedLabel}</span>
                </span>
                <span className="tabular-nums">
                  {answeredCount}/{activeQuestions.length} respondidas
                </span>
              </div>
            </div>

            {/* Single-question focused card with large tactile options */}
            <article className="bg-surface-card border border-outline-subtle rounded-2xl p-5 sm:p-7 flex flex-col gap-5 shadow-xs">
              <h2 className="font-title text-base sm:text-lg font-semibold text-on-surface leading-7">
                {currentQuestion.prompt}
              </h2>

              <div
                role="radiogroup"
                aria-label={`Opciones para pregunta ${qIdx + 1}`}
                className="flex flex-col gap-3"
              >
                {currentQuestion.options.map((opt, idx) => {
                  const selected = answers[currentQuestion.id] === idx;
                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <label
                      key={opt}
                      className={`p-4 rounded-xl border flex items-start sm:items-center gap-3.5 min-h-[56px] cursor-pointer transition-all select-none ${
                        selected
                          ? 'border-2 border-primary bg-primary-container/30 shadow-xs'
                          : 'border-outline-subtle hover:border-primary/50 bg-surface/50 active:bg-surface'
                      }`}
                    >
                      <input
                        type="radio"
                        name={currentQuestion.id}
                        checked={selected}
                        onChange={() => handleSelectOption(currentQuestion.id, idx)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-code text-sm font-bold shrink-0 transition-colors ${
                          selected
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-card border border-outline text-on-surface/80'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="font-body text-[15px] sm:text-base text-on-surface leading-6 pt-0.5 sm:pt-0">
                        {opt}
                      </span>
                    </label>
                  );
                })}
              </div>
            </article>

            {incidentLogged && (
              <p className="text-[13px] text-shield font-medium bg-shield-container border border-shield/30 rounded-xl px-4 py-3">
                Contexto registrado para revisión Shield: «{incidentLogged}»
              </p>
            )}

            {/* Mobile-first touch controls (>=48px height, thumb-friendly primary CTA on top on mobile) */}
            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5">
                {qIdx > 0 ? (
                  <button
                    type="button"
                    onClick={() => setQIdx((i) => i - 1)}
                    className="min-h-[48px] px-4 rounded-lg border border-outline bg-surface-card text-on-surface hover:border-primary font-label text-sm font-semibold cursor-pointer"
                  >
                    Anterior
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStep('preview')}
                    className="min-h-[48px] px-4 rounded-lg border border-outline bg-surface-card text-on-surface/80 hover:border-primary font-label text-sm font-medium cursor-pointer"
                  >
                    Condiciones
                  </button>
                )}
                <button
                  type="button"
                  onClick={handlePauseAndSave}
                  className="min-h-[48px] px-4 rounded-lg border border-primary/40 bg-primary-container/25 text-on-surface hover:border-primary font-label text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PauseCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Pausar y guardar</span>
                </button>
              </div>

              {qIdx < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setQIdx((i) => i + 1)}
                  className="min-h-[48px] w-full sm:w-auto px-6 rounded-lg bg-primary text-on-primary hover:bg-on-primary-container font-label text-[15px] font-semibold shadow-xs cursor-pointer"
                >
                  Siguiente pregunta
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="min-h-[48px] w-full sm:w-auto px-6 rounded-lg bg-primary text-on-primary hover:bg-on-primary-container font-label text-[15px] font-semibold shadow-xs cursor-pointer"
                >
                  Finalizar evaluación (demo)
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowIncidentModal(true)}
              className="min-h-[48px] text-link font-label text-sm font-medium text-center hover:underline cursor-pointer"
            >
              Reportar interrupción o incidente técnico (Shield)
            </button>
          </section>
        )}

        {/* PASO 4: Pantalla final de confirmación clara */}
        {step === 'done' && (
          <section className="bg-surface-card border border-outline-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-5 text-center items-center anim-enter">
            <AnimatedBrandIcon name="check" size="lg" animated={false} />
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-shield">
                Sesión registrada correctamente
              </span>
              <h2 className="font-headline text-2xl font-bold text-on-surface">
                ¡Gracias por completar tu evaluación!
              </h2>
            </div>

            <p className="font-body text-sm sm:text-[15px] text-on-surface/80 max-w-lg leading-6">
              Tus respuestas de demostración fueron guardadas para el código{' '}
              <span className="font-code font-semibold text-on-surface">
                {codeInput.trim().toUpperCase()}
              </span>{' '}
              ({resolvedProfileName}). El equipo evaluador revisará el informe descriptivo junto con el contexto de sesión, sin decisiones automáticas.
            </p>

            <div className="w-full max-w-md bg-surface border border-outline-subtle rounded-xl p-4 grid grid-cols-2 gap-3 text-left text-sm">
              <div>
                <span className="font-label text-xs text-text-secondary block">
                  Reactivos guardados
                </span>
                <span className="font-code font-semibold text-on-surface tabular-nums">
                  {answeredCount} de {activeQuestions.length}
                </span>
              </div>
              <div>
                <span className="font-label text-xs text-text-secondary block">
                  Estado Shield
                </span>
                <span className="font-label font-semibold text-shield">
                  {incidentLogged ? 'Con nota contextual' : 'Sesión registrada'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setStep('code');
                  setQIdx(0);
                  setIncidentLogged('');
                }}
                className="min-h-[44px] px-5 rounded-md border border-outline bg-surface-card text-on-surface hover:border-primary font-label text-sm font-semibold cursor-pointer"
              >
                Ingresar otro código
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="min-h-[44px] px-5 rounded-md bg-primary text-on-primary hover:bg-on-primary-container font-label text-sm font-semibold cursor-pointer"
              >
                Volver a portada pública
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Modal Incidente Shield */}
      {showIncidentModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowIncidentModal(false);
          }}
          className="fixed inset-0 z-50 bg-night-navy/60 flex items-center justify-center p-4"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIncidentLogged(incidentDraft.trim());
              setShowIncidentModal(false);
              onToast('Incidente registrado para revisión contextual Shield.');
            }}
            className="bg-surface-card border border-outline-subtle rounded-2xl max-w-md w-full p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-lg font-bold text-on-surface">
                Reportar interrupción
              </h3>
              <button
                type="button"
                onClick={() => setShowIncidentModal(false)}
                aria-label="Cerrar"
                className="w-9 h-9 rounded-md border border-outline flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-body text-sm text-on-surface/80">
              Cuéntanos brevemente qué ocurrió (desconexión, llamada o cierre accidental). Esta nota se adjunta al registro Shield para revisión humana.
            </p>
            <textarea
              required
              rows={3}
              value={incidentDraft}
              onChange={(e) => setIncidentDraft(e.target.value)}
              placeholder="Ej. Perdí señal móvil durante 30 segundos al cargar la pregunta."
              className="p-3 rounded-md border border-outline bg-surface text-sm focus:border-primary focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowIncidentModal(false)}
                className="min-h-[40px] px-4 rounded-md border border-outline text-sm font-medium cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="min-h-[40px] px-4 rounded-md bg-primary text-on-primary text-sm font-semibold cursor-pointer"
              >
                Guardar nota
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Ayuda */}
      {showHelp && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowHelp(false);
          }}
          className="fixed inset-0 z-50 bg-night-navy/60 flex items-center justify-center p-4"
        >
          <div className="bg-surface-card border border-outline-subtle rounded-2xl max-w-md w-full p-6 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-lg font-bold text-on-surface">
                Soporte técnico (demo)
              </h3>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                aria-label="Cerrar"
                className="w-9 h-9 rounded-md border border-outline flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="font-body text-sm text-on-surface/80 leading-6">
              Tu progreso se guarda automáticamente en modo demostración. Puedes usar «Pausar y guardar» en cualquier momento o reportar una desconexión; ninguna interrupción técnica invalida tu participación.
            </p>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="self-end min-h-[40px] px-4 rounded-md bg-primary text-on-primary text-sm font-semibold cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
