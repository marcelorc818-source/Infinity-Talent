import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  ChevronRight,
  Compass,
  Leaf,
  Lightbulb,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  AppRoute,
  AssessmentFamily,
  AssessmentModule,
} from '../types/infinity';
import { ASSESSMENT_MODULES, FUTURE_SKILLS_2035, INITIAL_PROFILES } from '../data/infinityData';
import { ModuleIcon3D } from '../components/BrandMark';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';
import { PublicFooter, PublicHeader } from '../components/PublicChrome';
import { SpotlightCard } from '../components/MotionPrimitives';
import { RoleMorphShowcase } from '../components/RoleMorphShowcase';
import { OrgShell } from '../components/OrgShell';

interface AssessmentCatalogProps {
  onNavigate: (route: AppRoute) => void;
  inOrgMode: boolean;
  onIncludeInBattery: (moduleId: string) => void;
  profileCount: number;
  initialFocus?: 'all' | 'future';
}

const FAMILIES: ('todas' | AssessmentFamily)[] = [
  'todas',
  'Personalidad',
  'Aptitudes',
  'Competencias',
  'Future Skills',
];

export const AssessmentCatalog: React.FC<AssessmentCatalogProps> = ({
  onNavigate,
  inOrgMode,
  onIncludeInBattery,
  profileCount,
  initialFocus = 'all',
}) => {
  const [search, setSearch] = useState('');
  const [family, setFamily] = useState<'todas' | AssessmentFamily>(
    initialFocus === 'future' ? 'Future Skills' : 'todas'
  );
  const [level, setLevel] = useState('todos');
  const [mode, setMode] = useState('todas');
  const [selectedModule, setSelectedModule] = useState<AssessmentModule | null>(null);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedModule) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedModule(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedModule]);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (initialFocus === 'future') {
      setFamily('Future Skills');
      const timer = window.setTimeout(() => {
        document.getElementById('future')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [initialFocus]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return ASSESSMENT_MODULES.filter((m) => {
      const matchFam = family === 'todas' || m.family === family;
      const matchLvl = level === 'todos' || m.level === level;
      const matchMode = mode === 'todas' || m.mode === mode;
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.shortUtility.toLowerCase().includes(q);
      return matchFam && matchLvl && matchMode && matchQ;
    });
  }, [search, family, level, mode]);

  const familyCount = (fam: 'todas' | AssessmentFamily) =>
    fam === 'todas'
      ? ASSESSMENT_MODULES.length
      : ASSESSMENT_MODULES.filter((m) => m.family === fam).length;

  const content = (
    <div className="w-full flex flex-col gap-8">
      {/* Breadcrumb contextual en modo público */}
      {!inOrgMode && (
        <nav aria-label="Ubicación actual" className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center gap-2 min-h-[38px] px-2.5 rounded-md border border-outline-subtle bg-surface-card text-on-surface hover:border-primary hover:text-primary transition-colors font-label text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer"
            >
              <AnimatedBrandIcon name="home" size="xs" animated={false} />
              <span>Inicio</span>
            </button>
            <ChevronRight className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
            <span className="font-headline text-sm font-bold text-on-surface">
              Catálogo de evaluaciones ({ASSESSMENT_MODULES.length})
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="font-label text-xs sm:text-sm font-medium text-link hover:underline whitespace-nowrap cursor-pointer"
          >
            Ir al Panel Demo →
          </button>
        </nav>
      )}

      {/* Encabezado */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
              <span className="text-primary">Infinity Assess · Descubrimiento de evaluaciones</span>
              <span className="text-outline" aria-hidden="true">·</span>
              <span className="text-warning">Evaluación orientativa y de desarrollo</span>
            </div>
            <h1 className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold tracking-[-0.5px] text-on-surface">
              <em className="text-gradient-flow text-gradient-flow-blue">
                {ASSESSMENT_MODULES.length} evaluaciones
              </em>{' '}
              para conocer y desarrollar talento
            </h1>
            <p className="font-body text-base text-text-secondary">
              Explora cada instrumento desde su utilidad práctica para equipos, supervisión y liderazgo. En esta versión piloto no se exponen reactivos ni se afirman validaciones psicométricas comerciales.
            </p>
          </div>
          {!inOrgMode && (
            <div className="relative w-full md:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar evaluación o habilidad..."
                aria-label="Buscar evaluación o habilidad"
                className="w-full min-h-[44px] pl-10 pr-3 rounded-md border border-outline bg-surface-card text-on-surface font-body text-sm focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              />
            </div>
          )}
        </div>

        <div className="bg-surface-card border border-outline-subtle rounded-xl p-4 flex items-start sm:items-center gap-3.5">
          <AnimatedBrandIcon name="flask" size="sm" />
          <p className="font-body text-sm text-text-secondary">
            <strong className="text-on-surface font-semibold">Nota de transparencia:</strong>{' '}
            Las evaluaciones de este catálogo son herramientas formativas y situacionales en desarrollo o basadas en marcos de referencia abierta. Al abrir cada ficha podrás consultar su estado metodológico y sus limitaciones.
          </p>
        </div>
      </section>

      {/* Filtros */}
      <section aria-label="Filtros de catálogo" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {FAMILIES.map((fam) => {
            const active = family === fam;
            const label =
              fam === 'todas'
                ? `Todas (${familyCount(fam)})`
                : `${fam} (${familyCount(fam)})`;
            return (
              <button
                key={fam}
                type="button"
                aria-pressed={active}
                onClick={() => setFamily(fam)}
                className={`min-h-[40px] px-4 rounded-lg font-label text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? fam === 'Future Skills'
                      ? 'bg-future text-on-future'
                      : 'bg-primary text-on-primary'
                    : fam === 'Future Skills'
                      ? 'bg-future-container text-on-future-container border border-future/20 hover:border-future'
                      : 'bg-surface-card text-on-surface border border-outline hover:border-primary'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
          <label className="flex items-center gap-2">
            <span className="font-label font-medium text-on-surface">Nivel:</span>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="min-h-[40px] rounded-md border border-outline bg-surface-card text-on-surface px-3 font-body text-sm focus:border-primary focus:outline-none"
            >
              <option value="todos">Todos los niveles</option>
              <option value="Operativo">Operativo</option>
              <option value="Administrativo/Técnico">Administrativo / Técnico</option>
              <option value="Supervisor/Coordinador">Supervisor / Coordinador</option>
              <option value="Gerencial">Gerencial</option>
            </select>
          </label>
          <label className="flex items-center gap-2">
            <span className="font-label font-medium text-on-surface">Modalidad:</span>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="min-h-[40px] rounded-md border border-outline bg-surface-card text-on-surface px-3 font-body text-sm focus:border-primary focus:outline-none"
            >
              <option value="todas">Todas</option>
              <option value="Autónoma">Autónoma</option>
              <option value="Práctica">Práctica / Autoconocimiento</option>
              <option value="IA autorizada">IA autorizada</option>
            </select>
          </label>
        </div>
      </section>

      {/* Grid de 19 tarjetas */}
      {filtered.length === 0 ? (
        <section className="bg-surface-card border border-outline-subtle rounded-xl p-10 text-center flex flex-col items-center gap-3">
          <p className="font-title text-lg font-semibold text-on-surface">
            Sin coincidencias para este filtro
          </p>
          <p className="font-body text-sm text-text-secondary">
            Ajusta el término de búsqueda o restablece los filtros seleccionados.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setFamily('todas');
              setLevel('todos');
              setMode('todas');
            }}
            className="min-h-[40px] px-4 rounded-md border border-outline text-on-surface font-label text-sm font-medium hover:bg-surface cursor-pointer"
          >
            Limpiar filtros
          </button>
        </section>
      ) : (
        <>
        <RoleMorphShowcase
          onCreateBatteryForRole={(_profileName, mods) => {
            if (mods[0]) {
              onIncludeInBattery(mods[0]);
            } else {
              onNavigate('wizard');
            }
          }}
        />

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((m) => {
            const isAiAllowed = m.mode === 'IA autorizada';
            const isFlipped = Boolean(flippedIds[m.id]);
            const isFuture = m.family === 'Future Skills';
            const matchingProfiles = INITIAL_PROFILES.filter((p) =>
              Array.isArray(p.modules) && p.modules.includes(m.id)
            )
              .slice(0, 3)
              .map((p) => p.name);

            return (
            <div
              key={m.id}
              className="h-full"
              style={{ perspective: '1000px' }}
            >
              <div
                className="relative h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                <SpotlightCard
                  as="article"
                  className={`chip-sheen rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 flex flex-col justify-between gap-4 h-full transition-all duration-300 ease-out hover:-translate-y-1.5 ${
                    m.id.startsWith('P')
                      ? 'hover:border-[#ff6b35]/60'
                      : m.id.startsWith('C')
                        ? 'hover:border-[#38bdf8]/60'
                        : m.id.startsWith('W')
                          ? 'hover:border-[#a78bfa]/60'
                          : 'hover:border-[#2dd4bf]/60'
                  } ${
                    isFlipped ? 'pointer-events-none opacity-0 motion-reduce:hidden' : ''
                  }`}
                  style={{ backfaceVisibility: 'hidden' }}
                >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <ModuleIcon3D id={m.id} family={m.family} restricted={m.restricted} />
                  <div className="flex flex-col items-end gap-1.5 min-w-0">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-teal-300 font-label text-xs font-semibold whitespace-nowrap">
                      Evaluación orientativa y de desarrollo
                    </span>
                    <span
                      title={
                        isAiAllowed
                          ? 'Infinity Talent Shield: IA permitida declarando su apoyo y verificando el resultado'
                          : 'Esta evaluación debe responderse con tu propio criterio, sin consultar herramientas de inteligencia artificial.'
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label text-xs font-semibold whitespace-nowrap ${
                        isAiAllowed
                          ? 'bg-future-container/75 text-future border border-future/25'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-400/35'
                      }`}
                    >
                      {isAiAllowed ? (
                        <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                      )}
                      <span>{isAiAllowed ? 'IA permitida' : 'Responder sin apoyo de IA'}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[13px] sm:text-sm font-medium text-on-surface/80">
                  {(m.status.toLowerCase().includes('situacional') || m.id.startsWith('W')) && (
                    <span className="text-teal-300 font-sans text-xs">Situacional ·</span>
                  )}
                  <span
                    className={`font-code font-semibold ${
                      m.restricted ? 'text-on-surface/70' : 'text-primary'
                    }`}
                  >
                    {m.id}
                  </span>
                  <span aria-hidden="true" className="text-outline">·</span>
                  <span>{m.family}</span>
                  <span aria-hidden="true" className="text-outline">·</span>
                  <span className="tabular-nums">~{m.duration}</span>
                </div>

                <h2 className="font-title text-lg font-semibold text-on-surface">
                  {m.name}
                </h2>
                <p className="font-body text-sm leading-6 text-on-surface/80">
                  {m.shortUtility}
                </p>
              </div>

              <footer className="pt-3 border-t border-outline-subtle flex items-center justify-between gap-3">
                <span className="font-body text-[13px] sm:text-sm font-medium text-on-surface/75 min-w-0 truncate">
                  {m.level}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleFlip(m.id)}
                    className="font-sans text-xs text-slate-gray hover:text-ink-black underline-offset-4 hover:underline cursor-pointer px-2 py-1"
                  >
                    Girar ficha ↻
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedModule(m)}
                    className={`shrink-0 whitespace-nowrap min-h-[40px] px-4 rounded-full font-label text-sm font-medium transition-colors cursor-pointer ${
                      m.restricted
                        ? 'bg-paper-white border border-black/10 text-text-secondary hover:border-ink-black'
                        : 'bg-ink-black text-paper-white hover:opacity-90'
                    }`}
                  >
                    Conocer evaluación
                  </button>
                </div>
              </footer>
            </SpotlightCard>

            {/* Reverso 3D */}
            <div
              className={`absolute inset-0 rounded-[24px] p-6 flex flex-col justify-between gap-4 ${
                isFuture
                  ? 'bg-blush-peach text-sienna-brown'
                  : 'bg-ink-black text-paper-white'
              } ${!isFlipped ? 'pointer-events-none opacity-0 motion-reduce:hidden' : ''}`}
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-code text-xs opacity-75">{m.id} · {m.family}</span>
                  <span className="font-sans text-xs opacity-80">
                    ~{m.durationMin} min · {m.mode}
                  </span>
                </div>
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.12em] opacity-70 mb-1">
                    Qué observa en el día a día
                  </p>
                  <p className="font-sans text-sm leading-relaxed line-clamp-3">
                    {m.whatIs}
                  </p>
                </div>
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.12em] opacity-70 mb-1">
                    Puestos donde más aplica
                  </p>
                  <p className="font-sans text-xs opacity-90">
                    {matchingProfiles.length > 0
                      ? matchingProfiles.join(' · ')
                      : 'Aplicable a múltiples perfiles de Costa Rica'}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-current/15">
                <button
                  type="button"
                  onClick={() => toggleFlip(m.id)}
                  className="px-4 py-2 rounded-full border border-current/30 font-sans text-xs font-medium hover:bg-current/10 transition-colors cursor-pointer"
                >
                  Volver
                </button>
                <button
                  type="button"
                  onClick={() => onIncludeInBattery(m.id)}
                  className={`px-4 py-2 rounded-full font-sans text-xs font-medium transition-opacity hover:opacity-90 cursor-pointer ${
                    isFuture
                      ? 'bg-sienna-brown text-paper-white'
                      : 'bg-paper-white text-ink-black'
                  }`}
                >
                  Agregar a batería →
                </button>
              </div>
            </div>
          </div>
        </div>
            );
          })}
        </section>
        </>
      )}

      {/* Future Skills 2035-2040 */}
      <section
        id="future"
        className="relative pt-10 border-t border-white/10 flex flex-col gap-6 overflow-hidden"
      >
        {/* Halo difuminado suave detrás de las 10 tarjetas */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-12 left-1/4 w-96 h-96 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-start gap-4 max-w-2xl">
            <AnimatedBrandIcon name="future" size="md" />
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-sm font-semibold text-violet-300">
                Infinity Future · Marco prospectivo
              </span>
              <h2 className="font-headline text-2xl sm:text-[32px] sm:leading-[40px] font-bold tracking-[-0.4px] text-white">
                10 competencias emergentes 2035–2040
              </h2>
              <p className="font-body text-base text-slate-300">
                Escenarios de planificación formativa inspirados en tendencias globales (horizonte WEF 2025–2030 y OIT proyectado a 2035–2040). No constituyen predicción científica validada.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('future')}
            className="min-h-[42px] px-5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:shadow-[0_0_24px_rgba(139,92,246,0.45)] transition-all duration-300 font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Abrir centro Infinity Future →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {FUTURE_SKILLS_2035.map((skill, idx) => {
            const icons = [Brain, Bot, Compass, BookOpen, Lightbulb, Users, ShieldCheck, BarChart3, Leaf, Lock];
            const SkillIcon = icons[idx % icons.length];
            const years = ['2035', '2038', '2040', '2035–2040'];
            const yearLabel = years[idx % years.length];
            const yearBadgeClass =
              yearLabel === '2035'
                ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30'
                : yearLabel === '2038'
                  ? 'bg-violet-500/15 text-violet-300 border-violet-400/30'
                  : yearLabel === '2040'
                    ? 'bg-teal-500/15 text-teal-300 border-teal-400/30'
                    : 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30';
            const parts = skill.text.split('Acción:');
            const scenarioText = parts[0]?.trim() || skill.text;
            const actionText = parts[1]?.trim();

            return (
              <article
                key={skill.num}
                className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-5 flex flex-col justify-between gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:shadow-[0_0_25px_rgba(139,92,246,0.18)]"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-8 h-8 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center text-violet-300">
                      <SkillIcon className="w-4 h-4" />
                    </span>
                    <span className={`font-code text-[10px] font-semibold px-2 py-0.5 rounded-full border ${yearBadgeClass}`}>
                      {yearLabel}
                    </span>
                  </div>
                  <h3 className="font-title text-sm sm:text-base font-semibold text-white leading-snug">
                    {skill.num}. {skill.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm leading-relaxed text-slate-300">
                    {scenarioText}
                  </p>
                </div>

                {actionText && (
                  <div className="border-t border-white/10 pt-3">
                    <p className="font-body text-xs leading-relaxed text-slate-300">
                      <span className="font-semibold text-[#2dd4bf]">Acción: </span>
                      {actionText}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Modal Ficha Técnica */}
      {selectedModule &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="module-dialog-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedModule(null);
            }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 overflow-y-auto bg-slate-950/85 backdrop-blur-md"
          >
            <div className="bg-[#0b1120] border border-white/15 shadow-2xl rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 border-b border-outline-subtle pb-4">
              <div className="flex items-center gap-4 min-w-0">
                <ModuleIcon3D
                  id={selectedModule.id}
                  family={selectedModule.family}
                  restricted={selectedModule.restricted}
                  animated={false}
                />
                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-code text-xs font-semibold text-primary">
                      {selectedModule.id} · {selectedModule.family} · {selectedModule.status}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-label text-xs font-semibold whitespace-nowrap ${
                        selectedModule.mode === 'IA autorizada'
                          ? 'bg-future-container/75 text-future border border-future/25'
                          : 'bg-surface text-on-surface/80 border border-outline-subtle'
                      }`}
                    >
                      {selectedModule.mode === 'IA autorizada' ? (
                        <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5 text-link shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {selectedModule.mode === 'IA autorizada'
                          ? 'IA permitida'
                          : 'Sin IA (Autónoma)'}
                      </span>
                    </span>
                  </div>
                  <h2
                    id="module-dialog-title"
                    className="font-headline text-xl sm:text-2xl font-bold text-on-surface"
                  >
                    {selectedModule.name}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModule(null)}
                aria-label="Cerrar ficha"
                className="w-10 h-10 rounded-md border border-outline-subtle flex items-center justify-center text-on-surface hover:bg-surface shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-secondary">
              <div className="bg-surface border border-outline-subtle rounded-lg p-4">
                <p className="font-label font-semibold text-on-surface mb-1">Qué es la evaluación</p>
                <p>{selectedModule.whatIs}</p>
              </div>
              <div className="bg-surface border border-outline-subtle rounded-lg p-4">
                <p className="font-label font-semibold text-on-surface mb-1">Qué mide</p>
                <p>{selectedModule.measures}</p>
              </div>
              <div className="bg-surface border border-outline-subtle rounded-lg p-4">
                <p className="font-label font-semibold text-on-surface mb-1">Por qué es importante</p>
                <p>{selectedModule.whyImportant}</p>
              </div>
              <div className="bg-surface border border-outline-subtle rounded-lg p-4">
                <p className="font-label font-semibold text-on-surface mb-1">Perfiles útiles</p>
                <p>{selectedModule.usefulProfiles}</p>
              </div>
            </div>

            <div className="bg-primary-container/40 border border-primary/20 rounded-lg p-4 flex flex-col gap-1.5 text-sm text-text-secondary">
              <p>
                <strong className="text-on-surface">Duración estimada y modalidad:</strong>{' '}
                {selectedModule.duration} · Modalidad {selectedModule.mode}
              </p>
              <p>
                <strong className="text-on-surface">Qué resultados genera:</strong>{' '}
                {selectedModule.resultsGenerated}
              </p>
              <p>
                <strong className="text-on-surface">Cómo contribuye al desarrollo del talento:</strong>{' '}
                {selectedModule.talentDevelopment}
              </p>
            </div>

            <div className="bg-warning-container/45 border border-warning/30 rounded-lg p-4 flex flex-col gap-1.5 text-sm text-on-warning-container">
              <p className="font-label font-semibold">
                Fuente, estado metodológico y limitaciones
              </p>
              <p>
                <strong>Fuente / metodología:</strong> {selectedModule.source}
              </p>
              <p>
                <strong>Estado específico:</strong> {selectedModule.methodStatus}
              </p>
              <p>
                <strong>Limitaciones:</strong> {selectedModule.limitations}
              </p>
            </div>

            <div className="pt-3 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={selectedModule.restricted}
                onClick={() => {
                  const id = selectedModule.id;
                  setSelectedModule(null);
                  onIncludeInBattery(id);
                }}
                className="min-h-[44px] px-4 rounded-md border border-outline text-on-surface hover:border-primary font-label text-sm font-medium disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                {selectedModule.restricted
                  ? 'No disponible en demo (restringida)'
                  : 'Incluir en batería'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedModule(null)}
                className="min-h-[44px] px-6 rounded-md bg-primary text-on-primary font-label text-sm font-semibold hover:bg-on-primary-container cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );

  if (inOrgMode) {
    return (
      <OrgShell
        activeRoute="catalog"
        onNavigate={onNavigate}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Buscar evaluación o habilidad..."
        profileCount={profileCount}
      >
        {content}
      </OrgShell>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader
        currentRoute="catalog"
        onNavigate={onNavigate}
        showBanner={false}
      />
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 lg:py-10 anim-enter">
        {content}
      </main>
      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
};
