import React, { useMemo, useState } from 'react';
import {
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
import { HomePanelButton } from '../components/HomePanelButton';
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
  const [validity, setValidity] = useState('7 días calendario');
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
            <BrandMark variant="light" width={30} height={18} animated />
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
        {/* Stepper con línea conectora animada */}
        <nav aria-label="Pasos de configuración" className="relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-5 left-[12.5%] right-[12.5%] h-[2px] bg-black/[0.08] rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#0F766E] via-[#2563EB] to-[#6D28D9] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(
              [
                [1, 'Perfil', 'Puesto o libre'],
                [2, 'Evaluaciones', 'Módulos y tiempos'],
                [3, 'Condiciones', 'IA y accesibilidad'],
                [4, 'Compartir', 'Código y QR'],
              ] as [1 | 2 | 3 | 4, string, string][]
            ).map(([n, title, sub]) => {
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
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-code text-xs font-semibold transition-all duration-300 ${
                      completed
                        ? 'bg-[#2dd4bf] text-[#0b0e14] shadow-[0_6px_16px_-4px_rgba(45,212,191,0.45)]'
                        : active
                          ? 'bg-gradient-to-r from-[#ff6b35] to-[#f59e0b] text-white ring-4 ring-[#ff6b35]/25 shadow-lg shadow-[#ff6b35]/25'
                          : 'bg-white/[0.06] border border-white/15 text-[#cbd5e1] group-hover:border-white/30'
                    }`}
                  >
                    {completed ? <Check className="w-4 h-4" /> : n}
                  </span>
                  <div>
                    <span
                      className={`block font-sans text-sm font-medium ${
                        active || completed ? 'text-ink-black' : 'text-slate-gray'
                      }`}
                    >
                      {title}
                    </span>
                    <span className="block font-sans text-xs text-ash-gray">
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
                className="group min-h-[40px] px-3.5 rounded-md border border-outline text-on-surface hover:border-primary font-label text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <AnimatedBrandIcon name="profiles" size="xs" animated={false} />
                Ver los {profiles.length} perfiles
              </button>
            </div>

            {/* Mode Toggle */}
            <div
              role="tablist"
              aria-label="Modo de armado de batería"
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 rounded-xl bg-surface border border-outline-subtle"
            >
              <button
                type="button"
                role="tab"
                aria-selected={batteryMode === 'profile'}
                onClick={() => handleModeSwitch('profile')}
                className={`group min-h-[46px] px-4 py-2.5 rounded-lg font-label text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  batteryMode === 'profile'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface hover:bg-surface-card'
                }`}
              >
                <AnimatedBrandIcon
                  name="profiles"
                  size="xs"
                  surface={batteryMode === 'profile' ? 'dark' : 'light'}
                  animated={false}
                />
                <span>Usar perfil sugerido</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={batteryMode === 'custom'}
                onClick={() => handleModeSwitch('custom')}
                className={`group min-h-[46px] px-4 py-2.5 rounded-lg font-label text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  batteryMode === 'custom'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface hover:bg-surface-card'
                }`}
              >
                <AnimatedBrandIcon
                  name="wizard"
                  size="xs"
                  surface={batteryMode === 'custom' ? 'dark' : 'light'}
                  animated={false}
                />
                <span>Armar batería desde cero (libre)</span>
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

                <div className="bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-sm font-semibold text-on-surface">
                      Selección libre ({selectedModuleDetails.length} módulos activos)
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm font-label font-semibold text-primary tabular-nums">
                      <AnimatedBrandIcon name="clock" size="xs" animated={false} />
                      <span>Tiempo total estimado: ~{baseMinutes} min</span>
                    </span>
                  </div>

                  {selectedModuleDetails.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedModuleDetails.map((m) => (
                        <span
                          key={m.id}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-body ${
                            m.family === 'Future Skills'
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
                            className="ml-0.5 p-0.5 rounded hover:bg-black/10 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="font-body text-sm text-text-secondary">
                      Inicias con una batería en blanco. Pulsa <strong>Elegir evaluaciones manualmente</strong> para marcar los módulos que necesites de los 4 bloques formativos (Personalidad, Cognición, Laborales y Future Skills).
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="min-h-[44px] px-6 rounded-md bg-primary text-on-primary hover:bg-on-primary-container font-label text-sm font-semibold cursor-pointer"
              >
                {batteryMode === 'profile'
                  ? 'Personalizar evaluaciones recomendadas'
                  : 'Elegir evaluaciones manualmente'}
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

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-medium text-on-surface">
                  Vigencia del enlace
                </span>
                <select
                  value={validity}
                  onChange={(e) => setValidity(e.target.value)}
                  className="min-h-[44px] px-3.5 rounded-md border border-outline bg-surface font-body text-sm focus:border-primary focus:outline-none"
                >
                  <option>7 días calendario</option>
                  <option>72 horas</option>
                  <option>14 días calendario</option>
                </select>
              </label>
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
    </div>
  );
};
