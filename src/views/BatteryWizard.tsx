import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  Mail,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import { AppRoute, JobProfile } from '../types/infinity';
import {
  ASSESSMENT_MODULES,
  JOB_CATEGORIES,
  calcModulesMinutes,
} from '../data/infinityData';
import { BrandMark } from '../components/BrandMark';
import { InfinityLogo3D } from '../components/InfinityLogo3D';
import { HomePanelButton } from '../components/HomePanelButton';
import { PsychometricEquivalencyMatrix } from '../components/PsychometricEquivalencyMatrix';
import { QrCodeSvg } from '../components/Charts';
import { AnimatedBrandIcon, BrandIconName } from '../components/AnimatedBrandIcon';

interface BatteryWizardProps {
  profiles: JobProfile[];
  initialProfileName?: string;
  initialModules?: string[];
  onCreateSession: (payload: {
    profileName: string;
    alias: string;
    modules: string[];
    validity: string;
    extendedTime: boolean;
    timeMode: 'open' | 'stopwatch' | 'strict';
    timeLimitMinutes: number;
  }) => string;
  onLaunchParticipant: (code: string) => void;
  onNavigate: (route: AppRoute) => void;
  onToast: (msg: string) => void;
}

export const BatteryWizard: React.FC<BatteryWizardProps> = ({
  profiles,
  initialProfileName = 'Supervisor de personal',
  initialModules,
  onCreateSession,
  onLaunchParticipant,
  onNavigate,
  onToast,
}) => {
  const isInitialCustom = initialProfileName === 'Perfil personalizado';
  const defaultCatalogProfile =
    profiles.find((p) => p.name === initialProfileName)?.name ||
    profiles[0]?.name ||
    'Supervisor de personal';

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [batteryMode, setBatteryMode] = useState<'profile' | 'custom'>(
    isInitialCustom ? 'custom' : 'profile'
  );
  const [profileName, setProfileName] = useState(defaultCatalogProfile);
  const [customName, setCustomName] = useState('');
  const [selectedModules, setSelectedModules] = useState<string[]>(() => {
    if (initialModules && initialModules.length > 0) return initialModules;
    if (isInitialCustom) return [];
    const found = profiles.find((p) => p.name === defaultCatalogProfile);
    return found ? [...found.modules] : ['W01', 'W03', 'F02'];
  });
  const [alias, setAlias] = useState('PART-DEMO-042');
  const [validity, setValidity] = useState('72 horas');
  const [customSearch, setCustomSearch] = useState('');
  const [customFamily, setCustomFamily] = useState<
    'Todas' | 'Personalidad' | 'Cognición' | 'Competencias' | 'Future Skills'
  >('Todas');
  const [showEquivalencyModal, setShowEquivalencyModal] = useState(false);
  const [extendedTime, setExtendedTime] = useState(true);
  const [timeMode, setTimeMode] = useState<'open' | 'stopwatch' | 'strict'>('open');
  const [generatedCode, setGeneratedCode] = useState('INF-9042-DEMO');
  const [copied, setCopied] = useState(false);
  const [templateKey, setTemplateKey] = useState<'seleccion' | 'desarrollo' | 'whatsapp'>('seleccion');
  const [copiedMsg, setCopiedMsg] = useState(false);

  const moduleCardClass = (id: string) => {
    if (id.startsWith('P')) {
      return 'bg-[#38bdf8]/10 border-[#38bdf8]/35 text-[#e0f2fe] shadow-[0_8px_20px_-8px_rgba(56,189,248,0.3)]';
    }
    if (id.startsWith('C')) {
      return 'bg-[#ff6b35]/10 border-[#ff6b35]/35 text-[#ffedd5] shadow-[0_8px_20px_-8px_rgba(255,107,53,0.3)]';
    }
    if (id.startsWith('W')) {
      return 'bg-[#2dd4bf]/10 border-[#2dd4bf]/35 text-[#ccfbf1] shadow-[0_8px_20px_-8px_rgba(45,212,191,0.3)]';
    }
    return 'bg-[#a78bfa]/10 border-[#a78bfa]/35 text-[#ede9fe] shadow-[0_8px_20px_-8px_rgba(167,139,250,0.3)]';
  };

  const activeProfile = useMemo(
    () => profiles.find((p) => p.name === profileName) || profiles[0],
    [profiles, profileName]
  );

  const selectedModuleDetails = useMemo(
    () =>
      selectedModules
        .map((id) => ASSESSMENT_MODULES.find((m) => m.id === id))
        .filter((m): m is NonNullable<typeof m> => Boolean(m)),
    [selectedModules]
  );

  const baseMinutes = useMemo(
    () => calcModulesMinutes(selectedModules),
    [selectedModules]
  );

  const totalMinutes = useMemo(() => {
    return extendedTime ? Math.round(baseMinutes * 1.25) : baseMinutes;
  }, [baseMinutes, extendedTime]);

  const handleProfileChange = (nextName: string) => {
    setProfileName(nextName);
    setBatteryMode('profile');
    const match = profiles.find((p) => p.name === nextName);
    if (match) {
      setSelectedModules([...match.modules]);
    }
  };

  const handleModeSwitch = (mode: 'profile' | 'custom') => {
    setBatteryMode(mode);
    if (mode === 'profile') {
      const target = profiles.find((p) => p.name === profileName) || profiles[0];
      if (target) {
        setProfileName(target.name);
        setSelectedModules([...target.modules]);
      }
    } else {
      setSelectedModules([]);
    }
  };

  const toggleMod = (id: string) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleGenerateCode = () => {
    const finalName =
      customName.trim() ||
      (batteryMode === 'custom' ? 'Batería personalizada' : profileName);
    const code = onCreateSession({
      profileName: finalName,
      alias: alias.trim() || 'PART-DEMO',
      modules: selectedModules.length > 0 ? selectedModules : ['W01', 'W03'],
      validity,
      extendedTime,
      timeMode,
      timeLimitMinutes: totalMinutes,
    });
    setGeneratedCode(code);
    setStep(4);
    onToast(`Invitación ${code} registrada en el panel de demostración.`);
  };

  const participantUrl = `${window.location.origin}/?codigo=${encodeURIComponent(generatedCode)}#participant`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(participantUrl).catch(() => undefined);
    setCopied(true);
    onToast('Enlace de participación copiado al portapapeles.');
    setTimeout(() => setCopied(false), 2000);
  };

  const selectableModules = ASSESSMENT_MODULES.filter((m) => !m.restricted);

  const profileModulesChanged =
    batteryMode === 'profile' &&
    activeProfile &&
    (activeProfile.modules.length !== selectedModules.length ||
      activeProfile.modules.some((id) => !selectedModules.includes(id)));

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="bg-surface-card border-b border-outline-subtle min-h-[70px] py-2.5 px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            aria-label="Ir a Inicio / Panel"
          >
            <InfinityLogo3D size="sm" showText={false} />
          </button>

          <nav aria-label="Ubicación actual" className="flex items-center gap-1.5 text-sm min-w-0">
            <HomePanelButton onClick={() => onNavigate('dashboard')} />
            <ChevronRight className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
            <h1 className="font-headline text-sm sm:text-base font-bold text-on-surface truncate">
              Configurar nueva batería
            </h1>
          </nav>
        </div>

        <span className="font-label text-xs font-medium text-warning whitespace-nowrap">
          Demostración · Sin envío real
        </span>
      </header>

      <main className="relative max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8 anim-enter">
        {/* Fondo animado Aurora / Orbs */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#2dd4bf]/15 blur-3xl animate-[floatSlow_9s_ease-in-out_infinite]" />
          <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#6366f1]/15 blur-3xl animate-[floatSlow_11s_ease-in-out_infinite_1s]" />
          <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-[#ff6b35]/12 blur-3xl animate-[floatSlow_13s_ease-in-out_infinite_2s]" />
        </div>
        {/* Stepper con línea conectora animada y aros conic-gradient */}
        <nav aria-label="Pasos de configuración" className="relative py-2">
          {/* Textura/halo sutil detrás del stepper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -inset-y-3 -z-10 opacity-[0.12] blur-2xl bg-gradient-to-r from-amber-500 via-teal-400 to-violet-500 rounded-full"
          />

          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-7 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-amber-500/25 via-teal-400/25 via-violet-500/25 to-emerald-400/25 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-teal-400 via-violet-400 to-emerald-400 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />
            <span
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent -skew-x-12 animate-[shimmerSweep_3.5s_linear_infinite] motion-reduce:animate-none"
            />
          </div>

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(
              [
                {
                  n: 1 as const,
                  title: 'Perfil',
                  sub: 'Puesto o libre',
                  conic: 'conic-gradient(from 0deg, #fbbf24, #f97316, #fde047, #fbbf24)',
                  activeBg: 'bg-[radial-gradient(circle_at_30%_30%,#fde047,#f97316_60%,#b45309)] shadow-[0_0_24px_rgba(249,115,22,0.6),inset_0_1px_2px_rgba(255,255,255,0.6)]',
                  halo: 'shadow-[0_0_22px_rgba(251,191,36,0.45)]',
                },
                {
                  n: 2 as const,
                  title: 'Evaluaciones',
                  sub: 'Módulos y tiempos',
                  conic: 'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #0ea5e9, #2dd4bf)',
                  activeBg: 'bg-[radial-gradient(circle_at_30%_30%,#67e8f9,#06b6d4_60%,#0f766e)] shadow-[0_0_24px_rgba(45,212,191,0.6),inset_0_1px_2px_rgba(255,255,255,0.6)]',
                  halo: 'shadow-[0_0_22px_rgba(45,212,191,0.45)]',
                },
                {
                  n: 3 as const,
                  title: 'Condiciones',
                  sub: 'IA y accesibilidad',
                  conic: 'conic-gradient(from 0deg, #8b5cf6, #d946ef, #818cf8, #8b5cf6)',
                  activeBg: 'bg-[radial-gradient(circle_at_30%_30%,#e879f9,#8b5cf6_60%,#4c1d95)] shadow-[0_0_24px_rgba(139,92,246,0.6),inset_0_1px_2px_rgba(255,255,255,0.6)]',
                  halo: 'shadow-[0_0_22px_rgba(139,92,246,0.45)]',
                },
                {
                  n: 4 as const,
                  title: 'Compartir',
                  sub: 'Código y QR',
                  conic: 'conic-gradient(from 0deg, #34d399, #2dd4bf, #06b6d4, #34d399)',
                  activeBg: 'bg-[radial-gradient(circle_at_30%_30%,#6ee7b7,#10b981_60%,#065f46)] shadow-[0_0_24px_rgba(16,185,129,0.6),inset_0_1px_2px_rgba(255,255,255,0.6)]',
                  halo: 'shadow-[0_0_22px_rgba(16,185,129,0.45)]',
                },
              ]
            ).map(({ n, title, sub, conic, activeBg, halo }) => {
              const active = step === n;
              const completed = step > n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setStep(n)}
                  className="group flex flex-col items-center text-center gap-2 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`relative p-[2px] rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-110 ${
                      active ? `scale-110 ${halo}` : 'opacity-85 group-hover:opacity-100'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-[100%] motion-reduce:animate-none ${
                        active ? 'animate-[spin_3s_linear_infinite]' : 'animate-[spin_6s_linear_infinite] opacity-70'
                      }`}
                      style={{ background: conic }}
                    />
                    <span
                      className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-code text-xs font-bold transition-all duration-300 ${
                        completed
                          ? 'bg-[#2dd4bf] text-[#0b0e14]'
                          : active
                            ? `${activeBg} text-white`
                            : 'bg-[#0b1220] text-slate-200'
                      }`}
                    >
                      {completed ? <Check className="w-4 h-4" /> : n}
                    </span>
                  </span>
                  <div>
                    <span
                      className={`block font-sans text-sm font-medium ${
                        active || completed ? 'text-white' : 'text-slate-300'
                      }`}
                    >
                      {title}
                    </span>
                    <span className="block font-sans text-xs text-slate-400">
                      {sub}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Paso 1 */}
        {step === 1 && (
          <section className="bg-surface-card border border-outline-subtle rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-1 max-w-xl">
                <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                  Define el punto de partida de la batería
                </h2>
                <p className="font-body text-sm text-text-secondary">
                  Mapa formativo preliminar para sugerir módulos personalizables; nunca funciona como criterio laboral validado ni filtro automático.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('profiles')}
                className="relative p-[1.5px] rounded-xl overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(6,182,212,0.28)] shrink-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[100%] animate-[spin_6s_linear_infinite] motion-reduce:animate-none opacity-65 group-hover:opacity-100"
                  style={{
                    background: 'conic-gradient(from 0deg, #64748b, #06b6d4, #8b5cf6, #64748b)',
                  }}
                />
                <span className="relative z-10 min-h-[38px] px-3.5 rounded-[10.5px] bg-[#0b1220]/90 group-hover:bg-[#111c33] text-slate-200 group-hover:text-white font-label text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="w-6 h-6 rounded-lg bg-[radial-gradient(circle_at_30%_30%,#67e8f9,#0284c7_70%,#0f172a)] border-t border-white/40 shadow-md flex items-center justify-center animate-[floatSlow_3.5s_ease-in-out_infinite] motion-reduce:animate-none">
                    <AnimatedBrandIcon name="profiles" size="xs" animated={false} />
                  </span>
                  Ver los {profiles.length} perfiles
                </span>
              </button>
            </div>

            {/* Mode Toggle */}
            <div
              role="tablist"
              aria-label="Modo de armado de batería"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1.5 rounded-2xl bg-[#070b14]/60 border border-white/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={batteryMode === 'profile'}
                onClick={() => handleModeSwitch('profile')}
                className={`relative p-[2px] rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                  batteryMode === 'profile'
                    ? 'shadow-[0_0_24px_rgba(45,212,191,0.35)]'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-[100%] motion-reduce:animate-none ${
                    batteryMode === 'profile'
                      ? 'animate-[spin_3.5s_linear_infinite]'
                      : 'animate-[spin_6s_linear_infinite] opacity-60'
                  }`}
                  style={{
                    background: 'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #10b981, #2dd4bf)',
                  }}
                />
                <span
                  className={`relative z-10 w-full min-h-[46px] px-4 py-2.5 rounded-[14px] font-label text-sm font-semibold inline-flex items-center justify-center gap-2.5 overflow-hidden transition-colors ${
                    batteryMode === 'profile'
                      ? 'bg-gradient-to-r from-[#0a2422] via-[#0d2e2e] to-[#0f3632] text-white'
                      : 'bg-[#0c1322]/90 text-slate-300 group-hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  />
                  <span className="relative z-10 w-7 h-7 rounded-lg bg-[radial-gradient(circle_at_30%_30%,#5eead4,#0d9488_70%,#042f2e)] border-t border-white/40 shadow-md flex items-center justify-center animate-[floatSlow_3.5s_ease-in-out_infinite] motion-reduce:animate-none">
                    <AnimatedBrandIcon name="profiles" size="xs" surface="dark" animated={false} />
                  </span>
                  <span className="relative z-10">Usar perfil sugerido</span>
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={batteryMode === 'custom'}
                onClick={() => handleModeSwitch('custom')}
                className={`relative p-[2px] rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                  batteryMode === 'custom'
                    ? 'shadow-[0_0_24px_rgba(139,92,246,0.4)]'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-[100%] motion-reduce:animate-none ${
                    batteryMode === 'custom'
                      ? 'animate-[spin_3.5s_linear_infinite]'
                      : 'animate-[spin_6s_linear_infinite] opacity-65'
                  }`}
                  style={{
                    background: 'conic-gradient(from 0deg, #8b5cf6, #6366f1, #06b6d4, #8b5cf6)',
                  }}
                />
                <span
                  className={`relative z-10 w-full min-h-[46px] px-4 py-2.5 rounded-[14px] font-label text-sm font-semibold inline-flex items-center justify-center gap-2.5 overflow-hidden transition-colors ${
                    batteryMode === 'custom'
                      ? 'bg-gradient-to-r from-[#1a1033] via-[#1f1645] to-[#132440] text-white'
                      : 'bg-[#0c1322]/90 text-slate-300 group-hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  />
                  <span className="relative z-10 w-7 h-7 rounded-lg bg-[radial-gradient(circle_at_30%_30%,#a5b4fc,#4f46e5_70%,#1e1b4b)] border-t border-white/40 shadow-md flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                    <AnimatedBrandIcon name="wizard" size="xs" surface="dark" animated={false} />
                  </span>
                  <span className="relative z-10">Armar batería desde cero (libre)</span>
                </span>
              </button>
            </div>

            {batteryMode === 'profile' ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <label className="md:col-span-8 flex flex-col gap-1.5">
                    <span className="font-label text-sm font-medium text-on-surface">
                      Puesto ({profiles.length} perfiles)
                    </span>
                    <select
                      value={profileName}
                      onChange={(e) => handleProfileChange(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-md border border-outline bg-surface font-body text-sm text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    >
                      {JOB_CATEGORIES.map((cat) => (
                        <optgroup key={cat} label={cat}>
                          {profiles
                            .filter((p) => p.category === cat)
                            .map((p) => (
                              <option key={p.id} value={p.name}>
                                {p.name} (~{calcModulesMinutes(p.modules)} min)
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>

                  <label className="md:col-span-4 flex flex-col gap-1.5">
                    <span className="font-label text-sm font-medium text-on-surface">
                      Etiqueta (opcional)
                    </span>
                    <input
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="Ej. Líder digital"
                      className="w-full min-h-[44px] px-3.5 rounded-md border border-outline bg-surface font-body text-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                    />
                  </label>
                </div>

                {/* Live Module Preview */}
                <div className="bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 flex flex-col gap-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label text-sm font-semibold text-on-surface">
                        Vista previa de módulos incluidos
                      </span>
                      <span className="font-code text-xs font-semibold text-on-primary-container bg-primary-container px-2 py-0.5 rounded tabular-nums">
                        {selectedModuleDetails.length} módulos
                      </span>
                      {profileModulesChanged && activeProfile && (
                        <button
                          type="button"
                          onClick={() => setSelectedModules([...activeProfile.modules])}
                          className="inline-flex items-center gap-1 font-label text-xs font-medium text-primary hover:underline cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Restaurar sugeridos
                        </button>
                      )}
                    </div>
                    <div className="inline-flex items-center gap-2 text-sm font-label font-semibold text-primary tabular-nums">
                      <AnimatedBrandIcon name="clock" size="xs" animated={false} />
                      <span>Tiempo total estimado: ~{baseMinutes} min</span>
                    </div>
                  </div>

                  {selectedModuleDetails.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedModuleDetails.map((m) => {
                        const isFuture = m.family === 'Future Skills';
                        return (
                          <span
                            key={m.id}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-body ${
                              isFuture
                                ? 'bg-future-container/60 border-future/30 text-on-future-container'
                                : 'bg-primary-container/45 border-primary/25 text-on-primary-container'
                            }`}
                          >
                            <span className="font-code font-semibold">{m.id}</span>
                            <span className="font-medium">{m.name}</span>
                            <span className="font-code text-xs opacity-75 tabular-nums">
                              {m.durationMin}m
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleMod(m.id)}
                              aria-label={`Quitar módulo ${m.id} ${m.name}`}
                              className="ml-0.5 p-0.5 rounded hover:bg-black/10 transition-colors cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="font-body text-sm text-text-secondary">
                      Quitaste todos los módulos sugeridos. Puedes restaurarlos o elegir nuevos módulos en el Paso 2.
                    </p>
                  )}

                  {activeProfile && (
                    <p className="font-body text-xs text-text-secondary border-t border-outline-subtle pt-2.5">
                      <strong className="text-on-surface">Enfoque orientativo ({activeProfile.name}):</strong>{' '}
                      {activeProfile.desc} En el siguiente paso podrás activar, quitar o sumar cualquiera de los 21 módulos disponibles del catálogo de 21 evaluaciones.
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-medium text-on-surface">
                    Nombre de la batería personalizada
                  </span>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="Ej. Evaluación formativa de ingreso comercial"
                    className="w-full min-h-[44px] px-3.5 rounded-md border border-outline bg-surface font-body text-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                  />
                </label>

                <div className="bg-[#0c1222]/85 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-label text-sm font-semibold text-white">
                        Selección libre ({selectedModuleDetails.length} módulos activos)
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-label font-semibold text-teal-300 tabular-nums px-2.5 py-1 rounded-full bg-teal-500/10 border border-teal-400/30">
                        <AnimatedBrandIcon name="clock" size="xs" animated={false} />
                        <span>Tiempo total estimado: ~{baseMinutes} min</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedModuleDetails.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setSelectedModules([])}
                          className="px-2.5 py-1.5 rounded-lg border border-white/15 text-xs font-label text-slate-300 hover:text-white hover:border-rose-400/50 cursor-pointer transition-colors"
                        >
                          Limpiar selección
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowEquivalencyModal(true)}
                        className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/35 text-xs font-label font-semibold text-cyan-200 hover:bg-cyan-500/20 cursor-pointer transition-colors"
                      >
                        ¿No sabes qué elegir? Ver equivalencias
                      </button>
                    </div>
                  </div>

                  {/* Buscador + pestañas por bloque formativo */}
                  <div className="flex flex-col gap-2.5">
                    <input
                      type="search"
                      value={customSearch}
                      onChange={(e) => setCustomSearch(e.target.value)}
                      placeholder="Buscar por nombre, habilidad o prueba clásica (ej. lógica, DISC, Raven)..."
                      aria-label="Buscar evaluación"
                      className="w-full min-h-[40px] px-3.5 rounded-xl border border-white/15 bg-[#070b14] text-sm text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          { id: 'Todas', label: `Todas (${ASSESSMENT_MODULES.length})` },
                          { id: 'Personalidad', label: 'Personalidad (8)' },
                          { id: 'Cognición', label: 'Aptitudes (5)' },
                          { id: 'Competencias', label: 'Competencias (5)' },
                          { id: 'Future Skills', label: 'Future Skills (3)' },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setCustomFamily(tab.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-label font-semibold border transition-colors cursor-pointer ${
                            customFamily === tab.id
                              ? 'bg-cyan-500/20 border-cyan-300/60 text-cyan-200'
                              : 'bg-white/[0.03] border-white/10 text-slate-300 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cuadrícula compacta de los 21 módulos */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1 scrollbar-dark">
                    {ASSESSMENT_MODULES.filter((m) => {
                      const matchFam =
                        customFamily === 'Todas' ||
                        (customFamily === 'Personalidad' && m.id.startsWith('P')) ||
                        (customFamily === 'Cognición' && m.id.startsWith('C')) ||
                        (customFamily === 'Competencias' && m.id.startsWith('W')) ||
                        (customFamily === 'Future Skills' && m.id.startsWith('F'));
                      const q = customSearch.toLowerCase().trim();
                      if (!q) return matchFam;
                      return (
                        matchFam &&
                        (m.id.toLowerCase().includes(q) ||
                          m.name.toLowerCase().includes(q) ||
                          m.summary.toLowerCase().includes(q) ||
                          m.family.toLowerCase().includes(q))
                      );
                    }).map((m) => {
                      const checked = selectedModules.includes(m.id);
                      const classicRef: Record<string, string> = {
                        P01: 'Ref. Big Five',
                        P02: 'Ref. Cleaver/DISC',
                        P03: 'Ref. Integridad/Zavic',
                        P07: 'Ref. Kostick',
                        P08: 'Ref. 16PF',
                        C01: 'Ref. Raven',
                        C03: 'Ref. Barsit',
                        C04: 'Ref. Barsit',
                        C05: 'Ref. Toulouse-Piéron',
                        W01: 'Ref. Moss',
                      };
                      const codeColor = m.id.startsWith('P')
                        ? 'bg-violet-500/20 text-violet-200 border-violet-400/40'
                        : m.id.startsWith('C')
                          ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40'
                          : 'bg-teal-500/20 text-teal-200 border-teal-400/40';
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => toggleMod(m.id)}
                          className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                            checked
                              ? 'border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_16px_rgba(34,211,238,0.15)]'
                              : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                  checked
                                    ? 'bg-cyan-400 border-cyan-300 text-slate-950'
                                    : 'border-white/25 bg-transparent'
                                }`}
                              >
                                {checked && <Check className="w-3 h-3 stroke-[3]" />}
                              </span>
                              <span
                                className={`font-code text-[11px] font-bold px-2 py-0.5 rounded-md border ${codeColor}`}
                              >
                                {m.id}
                              </span>
                            </div>
                            <span className="font-code text-[11px] text-slate-300 tabular-nums">
                              ~{m.durationMin} min
                            </span>
                          </div>
                          <span className="font-title text-xs sm:text-sm font-semibold text-white leading-snug">
                            {m.name}
                          </span>
                          <p className="font-body text-[11px] text-slate-400 line-clamp-1">
                            {m.summary}
                          </p>
                          {classicRef[m.id] && (
                            <span className="self-start text-[10px] font-code px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-200/80">
                              {classicRef[m.id]}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-end gap-3">
              {batteryMode === 'custom' && selectedModuleDetails.length === 0 && (
                <span className="text-xs text-amber-300 font-body">
                  Selecciona al menos 1 evaluación para continuar
                </span>
              )}
              <button
                type="button"
                disabled={batteryMode === 'custom' && selectedModuleDetails.length === 0}
                onClick={() => setStep(2)}
                className="relative p-[2px] rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_28px_rgba(45,212,191,0.4)] hover:shadow-[0_0_38px_rgba(99,102,241,0.55)] disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[100%] animate-[spin_3s_linear_infinite] motion-reduce:animate-none"
                  style={{
                    background: 'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #6366f1, #8b5cf6, #2dd4bf)',
                  }}
                />
                <span className="relative z-10 min-h-[46px] px-6 py-2.5 rounded-[14px] bg-gradient-to-r from-[#0d2a2e] via-[#102042] to-[#1d143d] group-hover:from-[#12383d] group-hover:via-[#162b59] group-hover:to-[#291b54] text-white font-label text-sm font-semibold inline-flex items-center gap-2.5 overflow-hidden transition-colors">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12"
                  />
                  <span className="relative z-10">
                    {batteryMode === 'profile'
                      ? 'Personalizar evaluaciones recomendadas'
                      : `Continuar con ${selectedModuleDetails.length} módulos`}
                  </span>
                  <ArrowRight className="relative z-10 w-4 h-4 text-teal-300 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Paso 2 */}
        {step === 2 && (
          <section className="bg-surface-card border border-outline-subtle rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                  Módulos y modalidad de IA
                </h2>
                <p className="font-body text-sm text-text-secondary">
                  {selectedModules.length} seleccionados · Duración total estimada:{' '}
                  <strong className="text-on-surface tabular-nums">
                    {calcModulesMinutes(selectedModules)} min
                  </strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
              {selectableModules.map((m) => {
                const checked = selectedModules.includes(m.id);
                return (
                  <label
                    key={m.id}
                    className={`group p-3.5 rounded-lg border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      checked
                        ? 'border-primary bg-primary-container/25'
                        : 'border-outline-subtle bg-surface hover:border-outline'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleMod(m.id)}
                        className="w-4 h-4 rounded text-primary focus:ring-primary shrink-0"
                      />
                      <AnimatedBrandIcon
                        name={m.id as BrandIconName}
                        size="xs"
                        animated={false}
                      />
                      <div className="min-w-0">
                        <p className="font-title text-sm font-semibold text-on-surface truncate">
                          {m.id} · {m.name}
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                          <span className="font-body text-xs text-text-secondary">
                            {m.family}
                          </span>
                          <span aria-hidden="true" className="text-outline text-xs">·</span>
                          <span
                            className={`inline-flex items-center px-1.5 py-0.5 rounded font-label text-[11px] font-semibold ${
                              m.mode === 'IA autorizada'
                                ? 'bg-future-container/75 text-future border border-future/25'
                                : 'bg-surface-card text-on-surface/75 border border-outline-subtle'
                            }`}
                          >
                            {m.mode === 'IA autorizada' ? 'IA permitida' : 'Sin IA (Autónoma)'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="font-code text-xs text-text-secondary tabular-nums shrink-0">
                      {m.durationMin}m
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="flex justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[44px] px-5 rounded-md border border-outline text-on-surface font-label text-sm font-medium cursor-pointer"
              >
                Anterior
              </button>
              <button
                type="button"
                disabled={selectedModules.length === 0}
                onClick={() => setStep(3)}
                className="min-h-[44px] px-6 rounded-md bg-primary text-on-primary font-label text-sm font-semibold disabled:opacity-45 cursor-pointer"
              >
                Continuar a condiciones
              </button>
            </div>
          </section>
        )}

        {/* Paso 3 */}
        {step === 3 && (
          <section className="bg-surface-card border border-outline-subtle rounded-2xl p-6 flex flex-col gap-6">
            <div>
              <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                Condiciones, plazo y accesibilidad
              </h2>
              <p className="font-body text-sm text-text-secondary">
                No solicitamos documento de identidad, cámara ni geolocalización.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-medium text-on-surface">
                  Identificador seudónimo (sin cédula)
                </span>
                <input
                  type="text"
                  value={alias}
                  onChange={(e) => setAlias(e.target.value)}
                  className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface font-code text-sm focus:border-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <span className="font-label text-sm font-medium text-on-surface">
                  Vigencia del enlace
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { value: '8 horas', hours: 8, sub: 'Mismo día' },
                    { value: '24 horas', hours: 24, sub: '1 día calendario' },
                    { value: '72 horas', hours: 72, sub: '3 días · Recomendado' },
                    { value: '168 horas', hours: 168, sub: '1 semana · máximo' },
                  ].map((opt) => {
                    const active = validity === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setValidity(opt.value)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-0.5 ${
                          active
                            ? 'bg-teal-500/15 border-teal-300/60 text-teal-200 shadow-[0_0_16px_rgba(45,212,191,0.28)]'
                            : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-teal-400/40'
                        }`}
                      >
                        <span className="font-code text-xs font-bold">{opt.value}</span>
                        <span className="font-body text-[11px] opacity-80">{opt.sub}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="font-body text-xs text-slate-400">
                  Vence aprox. el{' '}
                  {new Date(
                    Date.now() + (parseInt(validity, 10) || 72) * 3600 * 1000
                  ).toLocaleString('es-CR', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'short',
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold text-on-surface uppercase tracking-wide">
                Modalidad de tiempo
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    id: 'open' as const,
                    title: 'Abierto con duración estimada',
                    badge: 'Recomendado',
                    desc: `Muestra ~${totalMinutes} min estimados y permite pausar sin cerrar la prueba.`,
                  },
                  {
                    id: 'stopwatch' as const,
                    title: 'Cronómetro informativo',
                    badge: 'Sin bloqueo',
                    desc: 'Muestra el tiempo transcurrido/sugerido en la barra superior sin bloquear el avance.',
                  },
                  {
                    id: 'strict' as const,
                    title: 'Límite estricto',
                    badge: 'Módulos cognitivos',
                    desc: `Al agotarse ${totalMinutes} min, guarda las respuestas actuales y finaliza automáticamente.`,
                  },
                ].map((opt) => {
                  const active = timeMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTimeMode(opt.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-1 ${
                        active
                          ? 'border-primary bg-primary-container/25 shadow-xs'
                          : 'border-outline-subtle bg-surface hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-xs font-semibold text-on-surface">
                          {opt.title}
                        </span>
                        <span className="text-[10px] font-code px-1.5 py-0.5 rounded bg-surface-card border border-outline-subtle text-text-secondary shrink-0">
                          {opt.badge}
                        </span>
                      </div>
                      <span className="font-body text-[11px] text-text-secondary leading-4">
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-outline-subtle cursor-pointer">
              <input
                type="checkbox"
                checked={extendedTime}
                onChange={(e) => setExtendedTime(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-primary focus:ring-primary"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-body text-sm font-medium text-on-surface">
                  Habilitar tiempo ampliado (+25%) y pausa/reanudación por accesibilidad
                </span>
                <span className="font-body text-xs text-text-secondary tabular-nums">
                  Duración efectiva estimada: {totalMinutes} min
                </span>
              </div>
            </label>

            <div className="flex justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] px-5 rounded-md border border-outline text-on-surface font-label text-sm font-medium cursor-pointer"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={handleGenerateCode}
                className="min-h-[44px] px-6 rounded-md bg-primary text-on-primary font-label text-sm font-semibold hover:bg-on-primary-container cursor-pointer"
              >
                Generar código de ejemplo
              </button>
            </div>
          </section>
        )}

        {/* Paso 4 */}
        {step === 4 && (
          <section className="bg-surface-card border border-outline-subtle rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                Invitación de ejemplo lista
              </h2>
              <span className="font-label text-xs font-medium text-warning">
                Simulado en demostración
              </span>
            </div>

            <div className="bg-surface border border-outline-subtle rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="flex flex-col gap-1.5 text-center md:text-left">
                <span className="font-label text-xs font-medium text-text-secondary">
                  Código único de participante ({customName.trim() || profileName})
                </span>
                <span className="font-code text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
                  {generatedCode}
                </span>
                <span className="font-body text-xs text-text-secondary">
                  En producción se genera un token aleatorio de 128 bits en servidor. Vigencia: {validity}.
                </span>
              </div>
              <QrCodeSvg value={participantUrl} />
            </div>

            {/* Selector de 3 plantillas de invitación */}
            {(() => {
              const roleLabel = customName.trim() || profileName;
              const modList = selectedModuleDetails.map((m) => `${m.id} (${m.name})`).join(', ');
              const templates = {
                seleccion: {
                  label: 'Profesional (Selección / Evaluación)',
                  subject: `Invitación a evaluación formativa · ${roleLabel} (${generatedCode})`,
                  body: `Hola,\n\nTe invitamos a completar la batería de evaluación para el puesto "${roleLabel}".\n• Duración estimada: ~${baseMinutes} min\n• Módulos: ${modList}\n• Código único: ${generatedCode}\n• Enlace directo: ${participantUrl}\n\nSaludos,\nEquipo de Talento`,
                },
                desarrollo: {
                  label: 'Desarrollo y recomendaciones (Interna)',
                  subject: `Batería de desarrollo · ${roleLabel} (${generatedCode})`,
                  body: `Hola,\n\nComo parte de tu plan de desarrollo en "${roleLabel}", habilitamos esta batería formativa (~${baseMinutes} min) con los módulos: ${modList}.\nIngresa con el código ${generatedCode} en: ${participantUrl}`,
                },
                whatsapp: {
                  label: 'Corta para WhatsApp / QR',
                  subject: `Evaluación ${roleLabel} · ${generatedCode}`,
                  body: `Hola! Te comparto tu acceso para "${roleLabel}" (~${baseMinutes} min).\nCódigo: ${generatedCode}\nEnlace: ${participantUrl}`,
                },
              };
              const activeTpl = templates[templateKey];

              return (
                <div className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-xs uppercase tracking-wider text-slate-300">
                      Plantillas de invitación
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          ['seleccion', 'Profesional'],
                          ['desarrollo', 'Desarrollo'],
                          ['whatsapp', 'WhatsApp / QR'],
                        ] as const
                      ).map(([k, lbl]) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setTemplateKey(k)}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            templateKey === k
                              ? 'bg-[#2dd4bf] text-[#0b0e14]'
                              : 'bg-white/[0.06] text-slate-300 hover:bg-white/10'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-200 bg-black/25 border border-white/10 rounded-xl p-3.5 leading-relaxed">
                    {activeTpl.body}
                  </pre>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(activeTpl.body).catch(() => undefined);
                        setCopiedMsg(true);
                        onToast('Mensaje copiado al portapapeles.');
                        setTimeout(() => setCopiedMsg(false), 2000);
                      }}
                      className="min-h-[40px] px-4 rounded-full bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 hover:bg-white/15 cursor-pointer"
                    >
                      {copiedMsg ? <Check className="w-4 h-4 text-[#2dd4bf]" /> : <Copy className="w-4 h-4" />}
                      {copiedMsg ? 'Copiado' : 'Copiar mensaje'}
                    </button>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(activeTpl.subject)}&body=${encodeURIComponent(activeTpl.body)}`}
                      className="min-h-[40px] px-4 rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#38bdf8] text-[#0b0e14] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90"
                    >
                      <Mail className="w-4 h-4" />
                      Abrir en correo (mailto:)
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(activeTpl.body)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-4 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-[#4ade80] text-xs sm:text-sm font-medium inline-flex items-center gap-2 hover:bg-[#25D366]/25"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                    <a
                      href={`https://t.me/share/url?url=${encodeURIComponent(participantUrl)}&text=${encodeURIComponent(activeTpl.body)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-4 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[#38bdf8] text-xs sm:text-sm font-medium inline-flex items-center gap-2 hover:bg-[#38bdf8]/25"
                    >
                      Compartir por Telegram
                    </a>
                  </div>
                </div>
              );
            })()}

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[42px] px-4 rounded-full bg-primary text-on-primary font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copiado' : 'Copiar enlace'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onToast('Vista previa de correo simulada (no se envían correos reales).')
                }
                className="min-h-[42px] px-4 rounded-md border border-outline text-on-surface font-label text-sm font-medium inline-flex items-center gap-2 hover:border-primary cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Enviar por correo (simulado)
              </button>
            </div>

            <div className="pt-4 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="min-h-[42px] px-4 rounded-md border border-outline text-on-surface font-label text-sm font-medium cursor-pointer"
              >
                Volver al dashboard
              </button>
              <button
                type="button"
                onClick={() => {
                  console.log('[Infinity Debug] Abriendo portal con:', generatedCode);
                  onLaunchParticipant(generatedCode);
                }}
                className="group min-h-[42px] px-5 rounded-md bg-link text-on-link font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <AnimatedBrandIcon name="code" size="xs" surface="dark" animated={false} />
                Probar código en Portal Participante
              </button>
            </div>
          </section>
        )}
      </main>

      {showEquivalencyModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowEquivalencyModal(false);
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-3xl scrollbar-dark">
            <button
              type="button"
              onClick={() => setShowEquivalencyModal(false)}
              aria-label="Cerrar matriz de equivalencias"
              className="sticky top-4 float-right mr-4 z-20 w-9 h-9 rounded-full bg-[#0b1323] border border-white/20 text-white hover:border-teal-400 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <PsychometricEquivalencyMatrix
              onSelectModuleCode={(code) => {
                if (!selectedModules.includes(code)) {
                  toggleMod(code);
                }
                setShowEquivalencyModal(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
