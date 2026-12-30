import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Clock,
  Layers,
  Plus,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { AppRoute, EvaluationSession } from '../types/infinity';
import { OrgShell } from '../components/OrgShell';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';
import { InfinityLogo3D } from '../components/InfinityLogo3D';
import { MotionNumber } from '../components/MotionPrimitives';
import heroTeamImg from '../assets/images/hero_latam_team_1797896594074.jpg';

interface OrgDashboardProps {
  sessions: EvaluationSession[];
  profileCount: number;
  onSelectReport: (code: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const TREND_MONTHS = ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const TREND_COMPLETED = [8, 10, 11, 12, 13, 14];
const TREND_SHIELD = [6, 8, 9, 11, 12, 14];

export const OrgDashboard: React.FC<OrgDashboardProps> = ({
  sessions,
  profileCount,
  onSelectReport,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [hoveredFunnel, setHoveredFunnel] = useState<string | null>(null);
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const filteredSessions = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return sessions;
    return sessions.filter(
      (s) =>
        s.code.toLowerCase().includes(q) ||
        s.profileName.toLowerCase().includes(q) ||
        s.status.toLowerCase().includes(q) ||
        s.shieldSummary.toLowerCase().includes(q)
    );
  }, [sessions, search]);

  const extraCount = Math.max(0, sessions.length - 3);
  const extraCompleted = sessions
    .slice(3)
    .filter((s) => s.status === 'Completada').length;
  const extraReview = sessions
    .slice(3)
    .filter((s) => s.status === 'Revisión').length;
  const extraInProgress = sessions
    .slice(3)
    .filter((s) => s.status === 'Invitada' || s.status === 'En progreso').length;

  const totalInvited = 24 + extraCount;
  const totalInProgress = 6 + extraInProgress;
  const totalCompleted = 14 + extraCompleted;
  const totalReview = 4 + extraReview;

  const statusTone = (status: EvaluationSession['status']) => {
    switch (status) {
      case 'Completada':
        return 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 px-2.5 py-0.5 rounded-full font-semibold';
      case 'Revisión':
        return 'bg-amber-500/15 text-amber-300 border border-amber-400/35 px-2.5 py-0.5 rounded-full font-semibold';
      case 'En progreso':
        return 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/35 px-2.5 py-0.5 rounded-full font-semibold';
      default:
        return 'bg-white/10 text-slate-200 border border-white/15 px-2.5 py-0.5 rounded-full font-medium';
    }
  };

  const funnelItems = [
    { label: 'Invitadas', value: totalInvited, pct: 100 },
    { label: 'Iniciadas', value: Math.max(20, totalInvited - 5), pct: 80 },
    { label: 'En progreso', value: totalInProgress, pct: 24 },
    { label: 'Completadas', value: totalCompleted, pct: 56 },
    { label: 'Informe descriptivo listo', value: totalCompleted, pct: 56 },
    { label: 'Revisión Shield', value: totalReview, pct: 20 },
  ];

  // Trend chart SVG geometry
  const svgW = 460;
  const svgH = 155;
  const padX = 28;
  const padY = 18;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padY * 2;
  const ptX = (i: number) => padX + (i / (TREND_MONTHS.length - 1)) * plotW;
  const ptY = (v: number) => padY + ((16 - v) / 12) * plotH;

  const lineCompleted = TREND_COMPLETED.map((v, i) => `${ptX(i)},${ptY(v)}`).join(' ');
  const areaCompleted = `M ${ptX(0)},${svgH - padY} L ${TREND_COMPLETED.map(
    (v, i) => `${ptX(i)},${ptY(v)}`
  ).join(' L ')} L ${ptX(TREND_MONTHS.length - 1)},${svgH - padY} Z`;
  const lineShield = TREND_SHIELD.map((v, i) => `${ptX(i)},${ptY(v)}`).join(' ');

  return (
    <OrgShell
      activeRoute="dashboard"
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="Buscar código o perfil..."
      onNavigate={onNavigate}
    >
      <div className="relative flex flex-col gap-5 overflow-x-hidden">
        {/* Fondo fotográfico humano y ejecutivo */}
        <img
          src={heroTeamImg}
          alt=""
          aria-hidden="true"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="pointer-events-none fixed inset-0 w-full h-full object-cover opacity-15 -z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#070b14]/94 via-[#070b14]/90 to-[#070b14] -z-10"
        />

        {/* 1. Hero Banner Ejecutivo */}
        <section className="rounded-2xl bg-[#0b1323]/85 backdrop-blur-xl border border-white/10 p-6 md:p-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-cyan-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-violet-500/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 max-w-3xl">
              <div className="w-20 h-20 rounded-full bg-white/[0.04] border border-cyan-400/30 shadow-[0_0_24px_rgba(34,211,238,0.2)] flex items-center justify-center shrink-0">
                <InfinityLogo3D size="md" showText={false} />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="inline-flex items-center gap-2 font-code text-[11px] font-semibold tracking-wider text-teal-300 uppercase">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse motion-reduce:animate-none" />
                  INFINITY TALENT · TALENT INTELLIGENCE PANEL
                </span>
                <h1 className="font-serif text-2xl sm:text-3xl font-normal text-white leading-tight">
                  Potencial humano,{' '}
                  <em className="text-gradient-flow text-gradient-flow-teal motion-reduce:animate-none">
                    medido con criterio.
                  </em>
                </h1>
                <p className="font-body text-sm text-slate-300 leading-6 max-w-2xl">
                  Evidencia psicométrica y de competencias con datos sintéticos de demostración. Apoya entrevistas, desarrollo y alineación de puestos sin rankings ni etiquetas automáticas.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('wizard')}
                className="group relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 font-label text-sm font-bold hover:shadow-[0_0_24px_rgba(34,211,238,0.4)] transition-all cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12"
                />
                <Plus className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Nueva batería</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 hover:border-cyan-400/50 text-slate-200 hover:text-white font-label text-sm font-semibold transition-all cursor-pointer"
              >
                Explorar 21 evaluaciones
              </button>
            </div>
          </div>
        </section>

        {/* 2. Franja de 6 KPIs Ejecutivos */}
        <section
          aria-label="Indicadores clave"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5"
        >
          {[
            {
              label: 'Invitaciones emitidas',
              val: totalInvited,
              sub: '+5 esta semana',
              topBorder: 'border-t-teal-400',
              numGrad: 'from-[#5eead4] to-[#14b8a6] drop-shadow-[0_0_10px_rgba(45,212,191,0.45)]',
              Icon: Sparkles,
              cube: 'from-teal-400 to-cyan-600',
              delay: '0s',
            },
            {
              label: 'En progreso',
              val: totalInProgress,
              sub: 'Pausa/reanudación',
              topBorder: 'border-t-cyan-400',
              numGrad: 'from-[#67e8f9] to-[#06b6d4] drop-shadow-[0_0_10px_rgba(6,182,212,0.45)]',
              Icon: Clock,
              cube: 'from-cyan-400 to-blue-600',
              delay: '0.4s',
            },
            {
              label: 'Completadas',
              val: totalCompleted,
              sub: 'Informes listos',
              topBorder: 'border-t-emerald-400',
              numGrad: 'from-[#6ee7b7] to-[#10b981] drop-shadow-[0_0_10px_rgba(16,185,129,0.45)]',
              Icon: Trophy,
              cube: 'from-emerald-400 to-teal-700',
              delay: '0.8s',
            },
            {
              label: 'Pendientes revisión',
              val: totalReview,
              sub: 'Contexto Shield',
              topBorder: 'border-t-amber-400',
              numGrad: 'from-[#fcd34d] to-[#f59e0b] drop-shadow-[0_0_10px_rgba(245,158,11,0.45)]',
              Icon: AlertTriangle,
              cube: 'from-amber-400 to-orange-600',
              delay: '1.2s',
            },
            {
              label: 'Módulos activos',
              val: 21,
              sub: '4 bloques clave',
              topBorder: 'border-t-violet-400',
              numGrad: 'from-[#c4b5fd] to-[#8b5cf6] drop-shadow-[0_0_10px_rgba(139,92,246,0.45)]',
              Icon: Layers,
              cube: 'from-violet-400 to-fuchsia-600',
              delay: '1.6s',
            },
            {
              label: 'Perfiles CR',
              val: profileCount,
              sub: 'Editables',
              topBorder: 'border-t-sky-400',
              numGrad: 'from-[#93c5fd] to-[#22d3ee] drop-shadow-[0_0_10px_rgba(34,211,238,0.45)]',
              Icon: Users,
              cube: 'from-sky-400 to-indigo-600',
              delay: '2s',
            },
          ].map((kpi) => (
            <article
              key={kpi.label}
              style={{ animationDelay: kpi.delay }}
              className={`group bg-[#0c1222]/85 border border-white/10 border-t-2 ${kpi.topBorder} hover:border-teal-400/50 hover:shadow-[0_0_24px_rgba(45,212,191,0.2)] transition-all duration-300 hover:scale-[1.02] hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-3deg)] rounded-xl p-4 flex flex-col gap-1.5 animate-[floatSlow_5s_ease-in-out_infinite] motion-reduce:animate-none`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[11px] font-medium text-slate-300 leading-tight">
                  {kpi.label}
                </span>
                <span
                  className={`relative overflow-hidden w-7 h-7 rounded-lg bg-gradient-to-br ${kpi.cube} border-t border-white/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_10px_rgba(0,0,0,0.4)] flex items-center justify-center text-white shrink-0`}
                >
                  <kpi.Icon className="w-3.5 h-3.5 relative z-10" />
                </span>
              </div>
              <p className={`font-headline text-2xl font-bold tabular-nums bg-gradient-to-r ${kpi.numGrad} bg-clip-text text-transparent`}>
                <MotionNumber value={kpi.val} />
              </p>
              <span className="font-body text-[11px] text-slate-400">{kpi.sub}</span>
            </article>
          ))}
        </section>

        {/* 3. Fila de Gráficas Ejecutivas Interactivas */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Embudo de evaluaciones */}
          <article className="lg:col-span-5 bg-[#0c1222]/85 border border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-title text-base font-bold text-white">
                  Embudo de evaluaciones
                </h2>
                <p className="font-body text-xs text-slate-400">
                  Conversión acumulada de procesos activos
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="font-label text-xs font-semibold text-teal-300 hover:underline cursor-pointer shrink-0"
              >
                Ver todas →
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {funnelItems.map((item, idx) => (
                <div
                  key={item.label}
                  onMouseEnter={() => setHoveredFunnel(item.label)}
                  onMouseLeave={() => setHoveredFunnel(null)}
                  className="relative flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-body text-slate-200">{item.label}</span>
                    <span className="font-code font-bold text-white tabular-nums">
                      {item.value}{' '}
                      <span className="text-slate-400 font-normal">({item.pct}%)</span>
                    </span>
                  </div>
                  <div className="h-3 w-full bg-white/[0.06] rounded-full overflow-hidden border border-white/10">
                    <div
                      className="relative h-full rounded-full bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-400 shadow-[0_0_16px_rgba(34,211,238,0.4)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden"
                      style={{
                        width: mounted ? `${item.pct}%` : '0%',
                        transitionDelay: `${idx * 120}ms`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-transparent via-white/45 to-transparent animate-[riseGlow_2.4s_ease-in-out_infinite] motion-reduce:animate-none"
                      />
                    </div>
                  </div>
                  {hoveredFunnel === item.label && (
                    <span className="absolute right-0 -top-6 px-2 py-0.5 rounded bg-[#070b14] border border-cyan-400/40 text-[10px] font-code text-cyan-200 shadow">
                      {item.pct}% del total
                    </span>
                  )}
                </div>
              ))}
            </div>
          </article>

          {/* Tendencia de evaluaciones y tasas */}
          <article className="lg:col-span-7 bg-[#0c1222]/85 border border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-title text-base font-bold text-white">
                  Tendencia de evaluaciones y tasas
                </h2>
                <p className="font-body text-xs text-slate-400">
                  Evolución mensual Jul – Dic
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/35 text-xs font-code font-semibold text-teal-200">
                Tiempo medio: ~38 min
              </span>
            </div>

            <div className="relative bg-white/[0.02] border border-white/10 rounded-xl p-3">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto overflow-visible">
                <defs>
                  <linearGradient id="dash-area-cyan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(34,211,238,0.28)" />
                    <stop offset="100%" stopColor="rgba(34,211,238,0.0)" />
                  </linearGradient>
                </defs>
                {[6, 10, 14].map((tick) => (
                  <line
                    key={tick}
                    x1={padX}
                    y1={ptY(tick)}
                    x2={svgW - padX}
                    y2={ptY(tick)}
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray="3 3"
                  />
                ))}
                <path
                  d={areaCompleted}
                  fill="url(#dash-area-cyan)"
                  className="origin-bottom transition-transform duration-1000"
                  style={{ transform: mounted ? 'scaleY(1)' : 'scaleY(0)' }}
                />
                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeDasharray="600"
                  strokeDashoffset={mounted ? 0 : 600}
                  className="transition-all duration-[1400ms] ease-out"
                  points={lineCompleted}
                />
                <polyline
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="2"
                  strokeDasharray="600"
                  strokeDashoffset={mounted ? 0 : 600}
                  className="transition-all duration-[1600ms] ease-out"
                  points={lineShield}
                />
                {TREND_MONTHS.map((m, i) => (
                  <g
                    key={m}
                    onMouseEnter={() => setHoveredMonth(i)}
                    onMouseLeave={() => setHoveredMonth(null)}
                    className="cursor-pointer"
                  >
                    <circle cx={ptX(i)} cy={ptY(TREND_COMPLETED[i])} r="4" fill="#22d3ee" />
                    <circle cx={ptX(i)} cy={ptY(TREND_SHIELD[i])} r="3.5" fill="#a78bfa" />
                    <text
                      x={ptX(i)}
                      y={svgH - 2}
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                      fontFamily="Source Code Pro, monospace"
                    >
                      {m}
                    </text>
                  </g>
                ))}
              </svg>

              {hoveredMonth !== null && (
                <div className="mt-2 flex items-center justify-between text-[11px] font-code bg-[#070b14] border border-white/15 rounded-lg px-3 py-1.5 text-slate-200">
                  <span>{TREND_MONTHS[hoveredMonth]}</span>
                  <span className="text-cyan-300">
                    Completadas: {TREND_COMPLETED[hoveredMonth]}
                  </span>
                  <span className="text-violet-300">
                    Con Shield: {TREND_SHIELD[hoveredMonth]}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 mt-2 text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  Evaluaciones completadas
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
                  Informes con contexto Shield
                </span>
              </div>
            </div>

            {/* 3 mini donut gauges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  title: 'Tasa de finalización',
                  pct: 56,
                  sub: '14 de 25 invitaciones',
                  stroke: '#22d3ee',
                  text: 'text-cyan-300',
                },
                {
                  title: 'Shield documentado',
                  pct: 80,
                  sub: '20 de 25 registros',
                  stroke: '#2dd4bf',
                  text: 'text-teal-300',
                },
                {
                  title: 'Cobertura del catálogo',
                  pct: 92,
                  sub: '19 de 21 usados',
                  stroke: '#a78bfa',
                  text: 'text-violet-300',
                },
              ].map((g) => {
                const r = 18;
                const circ = 2 * Math.PI * r;
                const dash = (g.pct / 100) * circ;
                return (
                  <div
                    key={g.title}
                    className="bg-white/[0.03] border border-white/10 rounded-xl p-3 flex items-center gap-3"
                  >
                    <svg width="46" height="46" viewBox="0 0 46 46" className="shrink-0 -rotate-90">
                      <circle
                        cx="23"
                        cy="23"
                        r={r}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="4"
                      />
                      <circle
                        cx="23"
                        cy="23"
                        r={r}
                        fill="none"
                        stroke={g.stroke}
                        strokeWidth="4"
                        strokeDasharray={`${mounted ? dash : 0} ${circ}`}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                        style={{ filter: `drop-shadow(0 0 6px ${g.stroke})` }}
                      />
                    </svg>
                    <div className="min-w-0">
                      <span className={`font-code text-base font-bold block ${g.text}`}>
                        <MotionNumber value={g.pct} />%
                      </span>
                      <span className="font-label text-[11px] font-semibold text-white block truncate">
                        {g.title}
                      </span>
                      <span className="font-body text-[10px] text-slate-400 block truncate">
                        {g.sub}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        </section>

        {/* 4. Bloque Destacado + Acciones Prioritarias */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#121933] via-[#0c1222] to-[#0b1f29] border border-violet-400/30 p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-code text-[11px] font-semibold tracking-wider text-violet-300 uppercase">
                ENTORNO DE EXPLORACIÓN · DATOS FICTICIOS
              </span>
              <h2 className="font-serif text-2xl font-normal text-white">
                Arma tu batería ideal en segundos
              </h2>
              <p className="font-body text-sm text-slate-300 leading-6 max-w-xl">
                Combina módulos de personalidad, aptitudes, competencias y Future Skills, o parte de uno de los 30 perfiles editables de Costa Rica.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('wizard')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-label text-sm font-semibold hover:shadow-[0_0_24px_rgba(139,92,246,0.45)] transition-all cursor-pointer"
              >
                <span>Abrir armador libre</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0c1222]/85 border border-white/10 rounded-2xl p-5 flex flex-col gap-3">
            <h2 className="font-title text-base font-bold text-white">
              Acciones prioritarias
            </h2>
            {[
              {
                title: 'INF-5504-DEMO · Servicio al cliente',
                badge: 'Revisión Shield',
                cls: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
                onClick: () => onSelectReport('INF-5504-DEMO'),
              },
              {
                title: 'Supervisor de personal',
                badge: 'Informe listo',
                cls: 'bg-teal-500/15 text-teal-300 border-teal-400/35',
                onClick: () => onSelectReport('INF-8421-DEMO'),
              },
              {
                title: 'Explorar matriz de equivalencias',
                badge: '12 pruebas clásicas',
                cls: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
                onClick: () => onNavigate('catalog'),
              },
            ].map((act) => (
              <button
                key={act.title}
                type="button"
                onClick={act.onClick}
                className="group p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-teal-400/50 flex items-center justify-between gap-3 text-left transition-all cursor-pointer"
              >
                <div className="min-w-0 flex flex-col gap-1">
                  <span className="font-label text-xs sm:text-sm font-semibold text-white truncate">
                    {act.title}
                  </span>
                  <span
                    className={`self-start text-[10px] font-code font-semibold px-2 py-0.5 rounded-full border ${act.cls}`}
                  >
                    {act.badge}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-teal-400 shrink-0 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </section>

        {/* 5. Actividad reciente y accesos directos */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-[#0c1222]/85 border border-white/10 rounded-xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-lg font-semibold text-white">
                Actividad reciente (demostración)
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="font-label text-sm font-medium text-teal-300 hover:underline cursor-pointer"
              >
                Ver todas
              </button>
            </div>

            {filteredSessions.length === 0 ? (
              <p className="py-6 text-sm text-slate-400 text-center">
                No se encontraron invitaciones con ese criterio de búsqueda.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="border-b border-white/10 text-slate-400 font-label text-xs uppercase tracking-wide">
                    <tr>
                      <th className="py-2.5 pr-4 font-semibold">Código</th>
                      <th className="py-2.5 pr-4 font-semibold">Perfil de puesto</th>
                      <th className="py-2.5 pr-4 font-semibold">Estado</th>
                      <th className="py-2.5 font-semibold">Shield</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-body text-sm">
                    {filteredSessions.map((row) => (
                      <tr
                        key={row.code}
                        onClick={() => onSelectReport(row.code)}
                        className="hover:bg-white/[0.03] cursor-pointer transition-colors"
                      >
                        <td className="py-3.5 pr-4 font-code text-xs sm:text-sm font-semibold text-teal-300 tabular-nums whitespace-nowrap">
                          {row.code}
                        </td>
                        <td className="py-3.5 pr-4 text-slate-100">
                          {row.profileName}
                        </td>
                        <td className="py-3.5 pr-4 whitespace-nowrap text-xs sm:text-sm">
                          <span className={statusTone(row.status)}>{row.status}</span>
                        </td>
                        <td className="py-3.5 text-slate-400 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-teal-400/80 shrink-0" />
                            <span>{row.shieldSummary}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 bg-[#0c1222]/85 border border-white/10 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-3">
            <h2 className="font-title text-lg font-semibold text-white">
              Accesos rápidos
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('profiles')}
              className="group p-3.5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-teal-400/50 flex items-center justify-between gap-2.5 text-left transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="profiles" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-slate-100">
                  Explorar {profileCount} perfiles editables
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-teal-400 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => onSelectReport('INF-8421-DEMO')}
              className="group p-3.5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-teal-400/50 flex items-center justify-between gap-2.5 text-left transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="analytics" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-slate-100">
                  Ver informe descriptivo ejemplo
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-teal-400 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => onSelectReport('INF-5504-DEMO')}
              className="group p-3.5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-teal-400/50 flex items-center justify-between gap-2.5 text-left transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="shield" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-slate-100">
                  Revisar bitácora Shield
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-teal-400 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('participant')}
              className="group p-3.5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-teal-400/50 flex items-center justify-between gap-2.5 text-left transition-all cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="code" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-teal-300">
                  Abrir Portal Participante
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-teal-400 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
          </aside>
        </section>
      </div>
    </OrgShell>
  );
};
