import React, { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { AppRoute, EvaluationSession } from '../types/infinity';
import { OrgShell } from '../components/OrgShell';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';
import { MotionNumber } from '../components/MotionPrimitives';
import heroTeamImg from '../assets/images/hero_latam_team_1797896594074.jpg';

interface OrgDashboardProps {
  sessions: EvaluationSession[];
  profileCount: number;
  onSelectReport: (code: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export const OrgDashboard: React.FC<OrgDashboardProps> = ({
  sessions,
  profileCount,
  onSelectReport,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');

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

  // Base illustrative totals matching design (24 / 6 / 14 / 4) plus any newly created demo sessions
  const extraCount = Math.max(0, sessions.length - 3);
  const extraInProgress = sessions.slice(3).filter((s) => s.status === 'Invitada' || s.status === 'En progreso').length;
  const extraCompleted = sessions.slice(3).filter((s) => s.status === 'Completada').length;
  const extraReview = sessions.slice(3).filter((s) => s.status === 'Revisión').length;

  const statusTone = (status: EvaluationSession['status']) => {
    switch (status) {
      case 'Completada':
        return 'text-shield font-semibold';
      case 'En progreso':
        return 'text-link font-semibold';
      case 'Revisión':
        return 'text-warning font-semibold';
      default:
        return 'text-primary font-semibold';
    }
  };

  return (
    <OrgShell
      activeRoute="dashboard"
      onNavigate={onNavigate}
      searchValue={search}
      onSearchChange={setSearch}
      profileCount={profileCount}
    >
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-1.5">
          <h1 className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold tracking-[-0.5px] text-on-surface">
            Hola, equipo de Organización Demo
          </h1>
          <p className="font-body text-sm sm:text-base text-text-secondary">
            Resumen formativo de evaluaciones activas con datos sintéticos de demostración. No se generan rankings ni etiquetas de aptitud.
          </p>
        </section>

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

        {/* 4 KPIs */}
        <section
          aria-label="Indicadores clave"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
        >
          <article className="group bg-[#0c1222]/85 border border-white/10 hover:border-teal-400/50 hover:shadow-[0_0_25px_rgba(45,212,191,0.15)] transition-all duration-500 hover:-translate-y-1 rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-slate-300">
                Invitaciones emitidas
              </span>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-teal-600 border-t border-white/30 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
                <AnimatedBrandIcon name="mail" size="xs" delay="0s" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-white tabular-nums">
                <MotionNumber value={24 + extraCount} />
              </p>
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse shadow-[0_0_8px_#2dd4bf]" />
            </div>
            <span className="font-body text-xs text-slate-400">
              En {4 + (extraCount > 0 ? 1 : 0)} baterías activas
            </span>
          </article>

          <article className="group bg-[#0c1222]/85 border border-white/10 hover:border-teal-400/50 hover:shadow-[0_0_25px_rgba(45,212,191,0.15)] transition-all duration-500 hover:-translate-y-1 rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-slate-300">
                En progreso
              </span>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 border-t border-white/30 shadow-lg shadow-blue-500/25 flex items-center justify-center">
                <AnimatedBrandIcon name="clock" size="xs" delay="0.35s" />
              </div>
            </div>
            <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-sky-300 tabular-nums">
              <MotionNumber value={6 + extraInProgress} />
            </p>
            <div className="h-1 bg-blue-500/20 rounded-full overflow-hidden my-0.5">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full transition-all duration-1000"
                style={{ width: `${Math.min(100, Math.round(((6 + extraInProgress) / Math.max(1, 24 + extraCount)) * 100))}%` }}
              />
            </div>
            <span className="font-body text-xs text-slate-400">
              Pausa y reanudación activas
            </span>
          </article>

          <article className="group bg-[#0c1222]/85 border border-white/10 hover:border-teal-400/50 hover:shadow-[0_0_25px_rgba(45,212,191,0.15)] transition-all duration-500 hover:-translate-y-1 rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-slate-300">
                Completadas
              </span>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-700 border-t border-white/30 shadow-lg shadow-emerald-500/25 flex items-center justify-center text-white">
                <Trophy className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-emerald-300 tabular-nums">
                <MotionNumber value={14 + extraCompleted} />
              </p>
              <Sparkles className="w-4 h-4 text-amber-300/80" />
            </div>
            <span className="font-body text-xs text-slate-400">
              Informes descriptivos listos
            </span>
          </article>

          <article className="group bg-[#0c1222]/85 border border-white/10 hover:border-teal-400/50 hover:shadow-[0_0_25px_rgba(45,212,191,0.15)] transition-all duration-500 hover:-translate-y-1 rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-slate-300">
                Pendientes de revisión
              </span>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 border-t border-white/30 shadow-lg shadow-amber-500/25 flex items-center justify-center text-white">
                <AlertTriangle className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-amber-300 tabular-nums">
                <MotionNumber value={4 + extraReview} />
              </p>
              <span className="text-[10px] font-code px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/30 text-amber-200">
                Atención
              </span>
            </div>
            <span className="font-body text-xs text-slate-400">
              Contexto Shield por documentar
            </span>
          </article>
        </section>

        {/* Actividad reciente y accesos directos */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-[#0c1222]/85 border border-white/10 rounded-xl p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-title text-lg font-semibold text-on-surface">
                Actividad reciente (demostración)
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="font-label text-sm font-medium text-link hover:underline cursor-pointer"
              >
                Ver todas
              </button>
            </div>

            {filteredSessions.length === 0 ? (
              <p className="py-6 text-sm text-text-secondary text-center">
                No se encontraron invitaciones con ese criterio de búsqueda.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="border-b border-outline-subtle text-text-secondary font-label text-xs uppercase tracking-wide">
                    <tr>
                      <th className="py-2.5 pr-4 font-semibold">Código</th>
                      <th className="py-2.5 pr-4 font-semibold">Perfil de puesto</th>
                      <th className="py-2.5 pr-4 font-semibold">Estado</th>
                      <th className="py-2.5 font-semibold">Shield</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-subtle font-body text-sm">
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
                          <span className={`inline-flex items-center gap-1.5 ${statusTone(row.status)}`}>
                            {row.status === 'Invitada' && (
                              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                            )}
                            {row.status}
                          </span>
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
