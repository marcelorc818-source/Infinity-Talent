import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppRoute, EvaluationSession } from '../types/infinity';
import { OrgShell } from '../components/OrgShell';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';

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

        {/* 4 KPIs */}
        <section
          aria-label="Indicadores clave"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
        >
          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-text-secondary">
                Invitaciones emitidas
              </span>
              <AnimatedBrandIcon name="mail" size="sm" delay="0s" />
            </div>
            <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-on-surface tabular-nums">
              {24 + extraCount}
            </p>
            <span className="font-body text-xs text-text-secondary">
              En {4 + (extraCount > 0 ? 1 : 0)} baterías activas
            </span>
          </article>

          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-text-secondary">
                En progreso
              </span>
              <AnimatedBrandIcon name="clock" size="sm" delay="0.35s" />
            </div>
            <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-link tabular-nums">
              {6 + extraInProgress}
            </p>
            <span className="font-body text-xs text-text-secondary">
              Pausa y reanudación activas
            </span>
          </article>

          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-text-secondary">
                Completadas
              </span>
              <AnimatedBrandIcon name="check" size="sm" delay="0.7s" />
            </div>
            <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-shield tabular-nums">
              {14 + extraCompleted}
            </p>
            <span className="font-body text-xs text-text-secondary">
              Informes descriptivos listos
            </span>
          </article>

          <article className="group bg-surface-card border border-outline-subtle rounded-xl p-5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-medium text-text-secondary">
                Pendientes de revisión
              </span>
              <AnimatedBrandIcon name="review" size="sm" delay="1.05s" />
            </div>
            <p className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold text-warning tabular-nums">
              {4 + extraReview}
            </p>
            <span className="font-body text-xs text-text-secondary">
              Contexto Shield por documentar
            </span>
          </article>
        </section>

        {/* Actividad reciente y accesos directos */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col gap-4">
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
                        className="hover:bg-surface cursor-pointer transition-colors"
                      >
                        <td className="py-3.5 pr-4 font-code text-xs sm:text-sm font-semibold text-on-surface tabular-nums whitespace-nowrap">
                          {row.code}
                        </td>
                        <td className="py-3.5 pr-4 text-on-surface">
                          {row.profileName}
                        </td>
                        <td className="py-3.5 pr-4 whitespace-nowrap text-xs sm:text-sm">
                          <span className={statusTone(row.status)}>{row.status}</span>
                        </td>
                        <td className="py-3.5 text-text-secondary text-xs sm:text-sm">
                          {row.shieldSummary}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 bg-surface-card border border-outline-subtle rounded-xl p-5 sm:p-6 flex flex-col gap-3">
            <h2 className="font-title text-lg font-semibold text-on-surface">
              Accesos rápidos
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('profiles')}
              className="group p-3.5 rounded-lg border border-outline-subtle hover:border-primary flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="profiles" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-on-surface">
                  Explorar {profileCount} perfiles editables
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onSelectReport('INF-8421-DEMO')}
              className="group p-3.5 rounded-lg border border-outline-subtle hover:border-primary flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="analytics" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-on-surface">
                  Ver informe descriptivo ejemplo
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onSelectReport('INF-5504-DEMO')}
              className="group p-3.5 rounded-lg border border-outline-subtle hover:border-shield flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="shield" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-on-surface">
                  Revisar bitácora Shield
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-shield shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('participant')}
              className="group p-3.5 rounded-lg border border-outline-subtle hover:border-link flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <AnimatedBrandIcon name="code" size="xs" animated={false} />
                <span className="font-label text-sm font-semibold text-link">
                  Abrir Portal Participante
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-link shrink-0" />
            </button>
          </aside>
        </section>
      </div>
    </OrgShell>
  );
};
