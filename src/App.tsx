import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  AppRoute,
  EvaluationSession,
  JobProfile,
} from './types/infinity';
import {
  ASSESSMENT_MODULES,
  INITIAL_PROFILES,
  INITIAL_SESSIONS,
} from './data/infinityData';
import { PublicHome } from './views/PublicHome';
import {
  formatCostaRicaDate,
  generateUniqueSessionCode,
} from './utils/sessionStorage';
import {
  AptitudeCode,
  CompetencyCode,
  PersonalityCode,
  scoreAptitudeModule,
  scoreBigFiveAnswers,
  scoreCompetencyModule,
  scoreP08Module,
  scorePersonalityModule,
} from './utils/scoringEngine';
import { scoreDiscAnswers } from './utils/discScorer';
import { Onboarding3D } from './views/Onboarding3D';
import { PrivacyPolicy } from './views/PrivacyPolicy';
import { BrandIdentity } from './views/BrandIdentity';
import { AuthLogin } from './views/AuthLogin';
import { AssessmentCatalog } from './views/AssessmentCatalog';
import { ProfilesCatalog } from './views/ProfilesCatalog';
import { OrgDashboard } from './views/OrgDashboard';
import { BatteryWizard } from './views/BatteryWizard';
import { ResultsReport } from './views/ResultsReport';
import { ParticipantPortal } from './views/ParticipantPortal';
import { InfinityFuture } from './views/InfinityFuture';
import { TrinityAssistant } from './components/TrinityAssistant';

const STORAGE_PROFILES_KEY = 'infinity_talent_profiles_v3';
const LEGACY_PROFILES_V2_KEY = 'infinity_talent_profiles_v2';
const LEGACY_PROFILES_KEY = 'infinity_talent_profiles_v1';
const STORAGE_SESSIONS_KEY = 'infinity_talent_sessions_v2';
const LEGACY_SESSIONS_KEY = 'infinity_talent_sessions_v1';

const VALID_ROUTES: AppRoute[] = [
  'home',
  'onboarding',
  'catalog',
  'future',
  'profiles',
  'login',
  'dashboard',
  'wizard',
  'results',
  'participant',
  'privacy',
  'brand',
];

function parseInitialRoute(): { route: AppRoute; code?: string } {
  const hash = window.location.hash.replace(/^#/, '');
  const [segment, param] = hash.split('/');
  if (VALID_ROUTES.includes(segment as AppRoute)) {
    return { route: segment as AppRoute, code: param };
  }
  return { route: 'home' };
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

class PortalErrorBoundary extends React.Component<
  { children: React.ReactNode; onBack: () => void },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode; onBack: () => void }) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#070b14] text-white flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl bg-[#121826] border border-red-400/30 p-6 space-y-4">
            <h2 className="font-serif text-xl text-white">Error al cargar el Portal del Participante</h2>
            <p className="font-code text-xs text-red-300 bg-black/30 p-3 rounded-lg break-words">
              {this.state.error.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ error: null });
                this.props.onBack();
              }}
              className="px-5 py-2.5 rounded-full bg-[#2dd4bf] text-[#0b0e14] font-sans text-sm font-semibold cursor-pointer"
            >
              Volver al Dashboard
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const initial = parseInitialRoute();
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [inOrgMode, setInOrgMode] = useState<boolean>(
    ['dashboard', 'profiles', 'wizard', 'results'].includes(initial.route)
  );
  const [profiles, setProfiles] = useState<JobProfile[]>(() => {
    const savedV3 = loadJson<JobProfile[] | null>(STORAGE_PROFILES_KEY, null);
    if (savedV3 && savedV3.length >= INITIAL_PROFILES.length) {
      return savedV3;
    }
    const prevV2 = loadJson<JobProfile[]>(LEGACY_PROFILES_V2_KEY, []);
    const legacy = prevV2.length > 0 ? prevV2 : loadJson<JobProfile[]>(LEGACY_PROFILES_KEY, []);
    const customLegacy = legacy
      .filter((p) => p.custom)
      .map((p) => ({
        ...p,
        academicProfile:
          p.academicProfile ||
          'Formación técnica o universitaria acorde al alcance del puesto en Costa Rica.',
        experienceRef:
          p.experienceRef || '1 a 3 años en funciones equivalentes (referencial).',
        essentialSkills:
          p.essentialSkills && p.essentialSkills.length > 0
            ? p.essentialSkills
            : p.competencies.map((c) => `${c} (OIT / O*NET)`),
      }));
    return [...customLegacy, ...INITIAL_PROFILES];
  });
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('infinity-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('infinity-theme', theme);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('infinity-theme-changed'));
  }, [theme]);

  useEffect(() => {
    const onToggle = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    window.addEventListener('infinity-toggle-theme', onToggle);
    return () => window.removeEventListener('infinity-toggle-theme', onToggle);
  }, []);

  const [sessions, setSessions] = useState<EvaluationSession[]>(() => {
    const savedV2 = loadJson<EvaluationSession[] | null>(
      STORAGE_SESSIONS_KEY,
      null
    );
    if (savedV2 && savedV2.length >= INITIAL_SESSIONS.length) {
      return savedV2;
    }
    const defaultCodes = new Set(INITIAL_SESSIONS.map((s) => s.code));
    const legacy = loadJson<EvaluationSession[]>(LEGACY_SESSIONS_KEY, []);
    const customLegacy = legacy
      .filter((s) => !defaultCodes.has(s.code))
      .map((s) => ({
        ...s,
        executiveSummary:
          s.executiveSummary ||
          `Informe de demostración para ${s.profileName}. ${s.strengths}`,
        radarExpectedValues:
          s.radarExpectedValues &&
          s.radarExpectedValues.length === s.radarLabels.length
            ? s.radarExpectedValues
            : s.radarLabels.map(() => 4.0),
        developmentPlan: s.developmentPlan || [],
        interviewGuide: s.interviewGuide || [],
      }));
    return [...customLegacy, ...INITIAL_SESSIONS];
  });
  const [selectedReportCode, setSelectedReportCode] = useState<string>(
    initial.code || 'INF-8421-DEMO'
  );
  const [participantCode, setParticipantCode] = useState<string>(
    initial.code || 'INF-8421-DEMO'
  );
  const [wizardPreset, setWizardPreset] = useState<{
    profileName?: string;
    modules?: string[];
  }>({});
  const [catalogFocus, setCatalogFocus] = useState<'all' | 'future'>('all');
  const [isParticipantTesting, setIsParticipantTesting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(profiles));
    } catch {
      // Ignore storage quota issues
    }
  }, [profiles]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(sessions));
    } catch {
      // Ignore storage quota issues
    }
  }, [sessions]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseInitialRoute();
      setRoute(parsed.route);
      if (parsed.code) {
        if (parsed.route === 'participant') setParticipantCode(parsed.code);
        if (parsed.route === 'results') setSelectedReportCode(parsed.code);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 3200);
  };

  const navigate = (nextRoute: AppRoute) => {
    if (nextRoute === 'dashboard' || nextRoute === 'profiles' || nextRoute === 'wizard' || nextRoute === 'results') {
      setInOrgMode(true);
    } else if (nextRoute === 'home') {
      setInOrgMode(false);
    }
    if (nextRoute !== 'catalog') {
      setCatalogFocus('all');
    }
    if (nextRoute !== 'participant') {
      setIsParticipantTesting(false);
    }
    setRoute(nextRoute);
    window.location.hash = nextRoute === 'home' ? '' : nextRoute;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const createDemoSession = ({
    profileName,
    alias,
    modules,
    validity,
    extendedTime,
    timeMode,
    timeLimitMinutes,
  }: {
    profileName: string;
    alias: string;
    modules: string[];
    validity: string;
    extendedTime: boolean;
    timeMode?: 'open' | 'stopwatch' | 'strict';
    timeLimitMinutes?: number;
  }): string => {
    const code = generateUniqueSessionCode(sessions.map((s) => s.code));
    const hasAi = modules.some(
      (modCode) =>
        ASSESSMENT_MODULES.find((m) => m.id === modCode)?.mode === 'IA autorizada'
    );
    const matchedProfile = profiles.find((p) => p.name === profileName);
    const radarLabels = matchedProfile
      ? [...matchedProfile.competencies, 'Seguimiento']
      : ['Comunicación', 'Criterio', 'Colaboración', 'Adaptabilidad', 'Seguimiento'];
    const radarExpectedValues = matchedProfile
      ? [...matchedProfile.goal, 4.0]
      : [4.0, 4.0, 4.0, 4.0, 4.0];

    const newSession: EvaluationSession = {
      code,
      participantAlias: alias,
      profileName,
      status: 'Invitada',
      shieldSummary: 'Registro disponible',
      shieldBadge: 'Registro disponible',
      dateLabel: formatCostaRicaDate(),
      modules,
      validity,
      extendedTime,
      timeMode: timeMode ?? 'open',
      timeLimitMinutes,
      aiMode: hasAi ? 'IA autorizada' : 'Autónoma',
      executiveSummary: `Invitación generada para ${profileName} con ${modules.length} módulos asignados (${modules.join(', ')}). Aún no registra respuestas completadas; una vez iniciada la sesión se actualizarán automáticamente las bandas descriptivas y la comparación frente al nivel esperado del puesto.`,
      sequenceSummary: 'Invitación emitida en demostración · Pendiente de inicio por participante.',
      participantNote: '«Sin observaciones registradas todavía.»',
      reviewerNote: 'Invitación creada desde el panel de Organización Demo.',
      radarLabels,
      radarValues: radarLabels.map(() => 0),
      radarExpectedValues,
      moduleMetrics: modules.map((modCode, idx) => {
        const catalogMod = ASSESSMENT_MODULES.find((m) => m.id === modCode);
        return {
          code: modCode,
          name: catalogMod
            ? `${modCode} · ${catalogMod.name}`
            : `${modCode} · Módulo asignado`,
          scoreLabel: 'Pendiente de aplicación',
          scoreScale5: null,
          expectedScale5: 4.0,
          expectedLabel: '4.0 / 5.0 · Adecuado',
          percentage: 0,
          pending: true,
          band: 'Pendiente de aplicación',
          practicalInterpretation: catalogMod
            ? `Pendiente de aplicación. Evaluará: ${catalogMod.shortUtility}`
            : 'Pendiente de aplicación por la persona participante.',
          tone: modCode.startsWith('F')
            ? 'future'
            : idx % 2 === 0
              ? 'primary'
              : 'link',
        };
      }),
      strengths: 'Aún sin datos completados. Se generarán tras finalizar la evaluación.',
      devActions: 'Compartir código individual con el participante para iniciar la sesión.',
      developmentPlan: [
        {
          priority: 'Prioridad alta',
          skill: `Completar batería inicial (${modules.join(', ')})`,
          action: 'Compartir el código individual y asegurar condiciones estables de conexión antes de iniciar.',
          howToApply: 'Enviar enlace o código con instrucciones claras sobre finalidad formativa y vigencia.',
        },
        {
          priority: 'Prioridad media',
          skill: 'Preparar conversación de bienvenida y contexto del puesto',
          action: `Revisar las competencias clave de ${profileName} junto con el líder de área.`,
          howToApply: 'Alinear expectativas del rol antes de interpretar los resultados.',
        },
        {
          priority: 'Potenciar',
          skill: 'Acompañamiento formativo centrado en la persona',
          action: 'Usar el informe final como insumo de desarrollo y no como filtro automático.',
          howToApply: 'Combinar los resultados con entrevista estructurada y muestra práctica de trabajo.',
        },
      ],
      interviewGuide: [
        {
          focus: `Expectativas y alcance de ${profileName}`,
          question:
            '¿Qué aspectos de este puesto te motivan más y en cuáles consideras que tu experiencia previa aporta mayor valor?',
          whatToObserve:
            'Claridad de motivación, ejemplos concretos y alineación con las funciones cotidianas.',
        },
        {
          focus: 'Método de trabajo y resolución de situaciones',
          question:
            'Cuéntame de una ocasión en la que debiste aprender un procedimiento nuevo en poco tiempo. ¿Cómo te organizaste?',
          whatToObserve:
            'Capacidad de aprendizaje autónomo, orden y solicitud oportuna de retroalimentación.',
        },
        {
          focus: 'Colaboración y comunicación diaria',
          question:
            'Describe cómo coordinas prioridades cuando dependes de información o entregas de otra área.',
          whatToObserve:
            'Comunicación preventiva, trato respetuoso y seguimiento de acuerdos.',
        },
      ],
      shieldEvents: [
        {
          timestamp: 'Ahora',
          label: 'Invitación generada (demo)',
          detail: `Vigencia configurada: ${validity}${extendedTime ? ' · Tiempo ampliado (+25%)' : ''}.`,
        },
      ],
    };
    setSessions((prev) => [newSession, ...prev]);
    return code;
  };

  const handleSaveReviewerNote = (code: string, note: string) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.code === code
          ? {
              ...s,
              reviewerNote: note || s.reviewerNote,
              shieldSummary: 'Contexto documentado',
              shieldBadge: 'Contexto documentado',
              status: s.status === 'Revisión' ? 'Completada' : s.status,
              shieldEvents: [
                ...s.shieldEvents,
                {
                  timestamp: 'Ahora',
                  label: 'Revisión humana actualizada',
                  detail: note || 'Nota contextual guardada.',
                },
              ],
            }
          : s
      )
    );
    showToast('Nota de revisión Shield guardada correctamente.');
  };

  const handleCompleteParticipant = (
    code: string,
    answers: Record<string, number>,
    incidentNote?: string,
    tabSwitches = 0,
    timing?: {
      startedAt: string;
      completedAt: string;
      actualDuration: string;
    }
  ) => {
    const answerValues = Object.values(answers);
    const answeredCount = answerValues.length;
    const avgOption =
      answeredCount > 0
        ? answerValues.reduce((acc, v) => acc + v, 0) / answeredCount
        : 2;
    const baseScore = Math.min(5, Math.max(1, Number((2.6 + avgOption * 0.65).toFixed(1))));

    const bigFive = scoreBigFiveAnswers(answers);
    const disc = scoreDiscAnswers(answers);
    const bigFiveDims = bigFive
      ? [
          bigFive.dimensions.A.scale5,
          bigFive.dimensions.C.scale5,
          bigFive.dimensions.E.scale5,
          bigFive.dimensions.O.scale5,
          bigFive.dimensions.N.scale5,
        ]
      : null;

    setSessions((prev) => {
      const exists = prev.some((s) => s.code === code);
      if (!exists) return prev;
      return prev.map((s) => {
        if (s.code !== code) return s;
        const updatedMetrics = s.moduleMetrics.map((m, idx) => {
          if (!m.pending) return m;
          const isP01 = m.code === 'P01' && bigFive !== null;
          const isDisc = (m.code === 'P02' || m.code === 'DISC') && disc !== null;
          const persRes =
            m.code === 'P03' ||
            m.code === 'P04' ||
            m.code === 'P05' ||
            m.code === 'P06' ||
            m.code === 'P07'
              ? scorePersonalityModule(m.code as PersonalityCode, answers)
              : null;
          const aptRes =
            m.code === 'C01' || m.code === 'C02' || m.code === 'C03' || m.code === 'C04' || m.code === 'C05'
              ? scoreAptitudeModule(m.code as AptitudeCode, answers)
              : null;
          const compRes =
            m.code === 'W01' ||
            m.code === 'W02' ||
            m.code === 'W03' ||
            m.code === 'W04' ||
            m.code === 'W05' ||
            m.code === 'F01' ||
            m.code === 'F02' ||
            m.code === 'F03'
              ? scoreCompetencyModule(m.code as CompetencyCode, answers)
              : null;
          const p08Res = m.code === 'P08' ? scoreP08Module(answers) : null;
          const offset = ((idx % 3) - 1) * 0.2;
          const realScore = isP01
            ? bigFive.overallScale5
            : isDisc
              ? disc.overallScale5
              : p08Res
                ? p08Res.scale5
                : persRes
                ? persRes.scale5
                : aptRes
                  ? aptRes.scale5
                  : compRes
                    ? compRes.scale5
                    : Math.min(5, Math.max(1, Number((baseScore + offset).toFixed(1))));
          const pct = Math.round((realScore / 5) * 100);
          return {
            ...m,
            pending: false,
            scoreScale5: realScore,
            percentage: pct,
            scoreLabel: `${realScore.toFixed(1)} / 5.0 escala`,
            band:
              realScore >= 4.3 && realScore >= m.expectedScale5
                ? ('Destacado / Fortaleza' as const)
                : realScore >= m.expectedScale5
                  ? ('Adecuado / Esperado' as const)
                  : ('Básico / En desarrollo' as const),
            practicalInterpretation: isP01
              ? `IPIP Big Five (50 ítems · facetas ${bigFive.dimensions.C.facets.slice(0, 3).join(', ')}): E ${bigFive.dimensions.E.scale5}, A ${bigFive.dimensions.A.scale5}, C ${bigFive.dimensions.C.scale5}, N ${bigFive.dimensions.N.scale5}, O ${bigFive.dimensions.O.scale5}. ${bigFive.dimensions.C.workStyle}`
              : isDisc
                ? `Libre-DISC (${disc.referenceTag} · estilo ${disc.dominantStyle}): ${disc.dimensions[disc.dominantStyle].summary} Fortaleza clave: ${disc.dimensions[disc.dominantStyle].strength}`
                : p08Res
                  ? p08Res.summary
                  : persRes
                  ? `${persRes.name} (${persRes.tag}): ${persRes.summary} Fortaleza: ${persRes.strength} Desarrollo: ${persRes.development}`
                  : aptRes
                    ? `${aptRes.name} (${aptRes.correctCount}/${aptRes.totalCount} aciertos · ${aptRes.percentage}%): ${aptRes.summary} Sugerencia: ${aptRes.recommendation}`
                    : compRes
                      ? `${compRes.name} (${compRes.tag}): ${compRes.summary} Sugerencia: ${compRes.recommendation}`
                      : 'Módulo completado; resultado descriptivo calculado a partir de las respuestas registradas.',
          };
        });
        const updatedRadarValues = s.radarValues.map((v, idx) => {
          if (v > 0) return v;
          if (bigFiveDims && idx < bigFiveDims.length) {
            return bigFiveDims[idx];
          }
          const offset = ((idx % 3) - 1) * 0.2;
          return Math.min(5, Math.max(1, Number((baseScore + offset).toFixed(1))));
        });
        return {
          ...s,
          dateLabel: formatCostaRicaDate(),
          startedAt: timing?.startedAt ?? s.startedAt,
          completedAt: timing?.completedAt ?? s.completedAt,
          actualDuration: timing?.actualDuration ?? s.actualDuration,
          status: incidentNote ? 'Revisión' : 'Completada',
          shieldSummary: incidentNote
            ? 'Incidencias por contextualizar'
            : 'Contexto documentado',
          shieldBadge: incidentNote
            ? 'Por contextualizar'
            : 'Contexto documentado',
          participantNote: incidentNote ? `«${incidentNote}»` : s.participantNote,
          sequenceSummary: `Sesión finalizada · ${answeredCount} reactivos respondidos · Salidas de pestaña: ${tabSwitches}.`,
          executiveSummary: `Batería completada al 100% (${updatedMetrics.length} de ${updatedMetrics.length} módulos aplicados) para ${s.profileName}. Los resultados descriptivos están disponibles para revisión humana y acompañamiento formativo${incidentNote ? ', considerando la nota técnica reportada en Shield' : ''}.`,
          radarValues: updatedRadarValues,
          moduleMetrics: updatedMetrics,
          shieldEvents: [
            ...s.shieldEvents,
            ...(incidentNote
              ? [
                  {
                    timestamp: 'Ahora',
                    label: 'Incidente reportado por participante',
                    detail: incidentNote,
                  },
                ]
              : []),
            {
              timestamp: 'Ahora',
              label: 'Evaluación enviada',
              detail: 'Respuestas registradas en modo demostración.',
            },
          ],
        };
      });
    });
    showToast(`Respuestas de ${code} guardadas en demostración.`);
  };

  const renderView = () => {
    switch (route) {
      case 'onboarding':
        return <Onboarding3D onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPolicy onNavigate={navigate} />;
      case 'brand':
        return <BrandIdentity onNavigate={navigate} />;
      case 'login':
        return (
          <AuthLogin
            onNavigate={navigate}
            onLoginSuccess={() => {
              setInOrgMode(true);
              navigate('dashboard');
              showToast('Sesión demo iniciada como Organización Demo.');
            }}
          />
        );
      case 'catalog':
        return (
          <AssessmentCatalog
            onNavigate={navigate}
            inOrgMode={inOrgMode}
            profileCount={profiles.length}
            initialFocus={catalogFocus}
            onIncludeInBattery={(moduleId) => {
              setWizardPreset({
                profileName: 'Perfil personalizado',
                modules: [moduleId, 'P04', 'F01'],
              });
              navigate('wizard');
            }}
          />
        );
      case 'future':
        return (
          <PortalErrorBoundary onBack={() => navigate('dashboard')}>
            <InfinityFuture
              profiles={profiles}
              inOrgMode={inOrgMode}
              onNavigate={navigate}
              onConfigureFutureBattery={(profileName, modules) => {
                setWizardPreset({ profileName, modules });
                navigate('wizard');
              }}
            />
          </PortalErrorBoundary>
        );
      case 'profiles':
        return (
          <ProfilesCatalog
            profiles={profiles}
            onAddProfile={(newP) => {
              setProfiles((prev) => [newP, ...prev]);
              showToast(`Perfil «${newP.name}» agregado al catálogo.`);
            }}
            onConfigureProfileInWizard={(profileName, modules) => {
              setWizardPreset({ profileName, modules });
              navigate('wizard');
            }}
            onCreateDemoInvite={(profile, modules) => {
              const code = createDemoSession({
                profileName: profile.name,
                alias: 'PART-DEMO-NEW',
                modules,
                validity: '7 días calendario',
                extendedTime: true,
              });
              showToast(`Invitación ${code} generada.`);
              return code;
            }}
            onNavigate={navigate}
            onToast={showToast}
          />
        );
      case 'dashboard':
        return (
          <OrgDashboard
            sessions={sessions}
            profileCount={profiles.length}
            onSelectReport={(code) => {
              setSelectedReportCode(code);
              navigate('results');
            }}
            onNavigate={navigate}
          />
        );
      case 'wizard':
        return (
          <BatteryWizard
            profiles={profiles}
            initialProfileName={wizardPreset.profileName}
            initialModules={wizardPreset.modules}
            onCreateSession={createDemoSession}
            onLaunchParticipant={(code) => {
              console.log('[Infinity Debug] Launching participant with code:', code);
              setParticipantCode(code);
              if (typeof window !== 'undefined') {
                window.history.pushState(
                  {},
                  '',
                  `/?codigo=${encodeURIComponent(code)}#participant`
                );
                window.scrollTo({ top: 0, behavior: 'auto' });
              }
              navigate('participant');
            }}
            onNavigate={navigate}
            onToast={showToast}
          />
        );
      case 'results':
        return (
          <ResultsReport
            sessions={sessions}
            selectedCode={selectedReportCode}
            onSelectCode={setSelectedReportCode}
            onSaveReviewerNote={handleSaveReviewerNote}
            onNavigate={navigate}
            onToast={showToast}
          />
        );
      case 'participant':
        return (
          <PortalErrorBoundary onBack={() => navigate('dashboard')}>
            <ParticipantPortal
              sessions={sessions}
              initialCode={participantCode}
              onCompleteSession={handleCompleteParticipant}
              onActiveAssessmentChange={setIsParticipantTesting}
              onNavigate={navigate}
              onToast={showToast}
            />
          </PortalErrorBoundary>
        );
      default:
        return (
          <PublicHome
            onNavigate={(next) => {
              if (next === 'catalog') setCatalogFocus('all');
              navigate(next);
            }}
            onOpenAnalyticsDemo={() => {
              setSelectedReportCode('INF-8421-DEMO');
              navigate('results');
            }}
            onOpenFutureFramework={() => {
              navigate('future');
            }}
            onToast={showToast}
          />
        );
    }
  };

  const hasBottomMobileNav =
    route === 'dashboard' ||
    route === 'profiles' ||
    (route === 'catalog' && inOrgMode) ||
    (route === 'future' && inOrgMode);

  return (
    <>
      {/* Líneas de luz en movimiento (estilo Infinity DJ) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none motion-reduce:hidden"
      >
        <div
          className="absolute -top-1/4 -left-1/4 w-[150%] h-[2px] bg-gradient-to-r from-transparent via-[#2dd4bf]/35 to-transparent rotate-[18deg] blur-[1px]"
          style={{ animation: 'marqueeLeft 18s linear infinite' }}
        />
        <div
          className="absolute top-1/3 -left-1/4 w-[150%] h-[1.5px] bg-gradient-to-r from-transparent via-[#38bdf8]/30 to-transparent -rotate-[12deg] blur-[1px]"
          style={{ animation: 'marqueeRight 24s linear infinite' }}
        />
        <div
          className="absolute bottom-1/4 -left-1/4 w-[150%] h-[1.5px] bg-gradient-to-r from-transparent via-[#a78bfa]/25 to-transparent rotate-[10deg] blur-[1px]"
          style={{ animation: 'marqueeLeft 28s linear infinite' }}
        />
      </div>

      {/* Líneas diagonales/orbitales de fondo con movimiento ambiental lento */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none motion-reduce:hidden"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <g style={{ transformOrigin: '50% 50%', animation: 'tealLineSwing 22s ease-in-out infinite alternate' }}>
            <path
              d="M -120 720 Q 520 340 1560 160"
              fill="none"
              stroke="rgba(45, 212, 191, 0.14)"
              strokeWidth="1.2"
            />
            <path
              d="M -120 720 Q 520 340 1560 160"
              fill="none"
              stroke="rgba(45, 212, 191, 0.55)"
              strokeWidth="1.8"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="18 82"
              style={{ animation: 'dashPulse 14s linear infinite' }}
            />
          </g>
          <g style={{ transformOrigin: '50% 50%', animation: 'violetLineFloat 28s ease-in-out infinite alternate' }}>
            <path
              d="M -100 220 Q 740 540 1540 760"
              fill="none"
              stroke="rgba(139, 92, 246, 0.14)"
              strokeWidth="1.2"
            />
            <path
              d="M -100 220 Q 740 540 1540 760"
              fill="none"
              stroke="rgba(167, 139, 250, 0.5)"
              strokeWidth="1.8"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="14 86"
              style={{ animation: 'dashPulse 18s linear infinite reverse' }}
            />
          </g>
        </svg>
      </div>

      {/* Marca de agua gigante en movimiento sutil (estilo Infinity DJ) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden z-0 select-none motion-reduce:hidden"
      >
        <div
          className="flex whitespace-nowrap font-serif text-[96px] sm:text-[140px] tracking-[0.08em] text-white/[0.025] uppercase"
          style={{ animation: 'marqueeLeft 60s linear infinite' }}
        >
          <span className="pr-16">INFINITY TALENT · HUMAN POTENTIAL INTELLIGENCE ·</span>
          <span className="pr-16">INFINITY TALENT · HUMAN POTENTIAL INTELLIGENCE ·</span>
        </div>
      </div>

      {renderView()}
      {!isParticipantTesting && (
        <TrinityAssistant
          profiles={profiles}
          currentRoute={route}
          hasBottomMobileNav={hasBottomMobileNav}
          onNavigate={navigate}
          onOpenAnalyticsDemo={() => {
            setSelectedReportCode('INF-8421-DEMO');
            navigate('results');
          }}
        />
      )}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-4 sm:left-6 z-50 bg-night-navy text-on-night-navy border border-luminous-teal/40 rounded-lg px-4 py-3 shadow-lg flex items-center gap-2.5 max-w-sm anim-enter no-print"
        >
          <CheckCircle2 className="w-4 h-4 text-luminous-teal shrink-0" />
          <span className="font-body text-sm">{toast}</span>
        </div>
      )}
    </>
  );
}
