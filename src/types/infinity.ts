export type AppRoute =
  | 'home'
  | 'onboarding'
  | 'catalog'
  | 'future'
  | 'profiles'
  | 'login'
  | 'dashboard'
  | 'wizard'
  | 'results'
  | 'participant'
  | 'privacy'
  | 'brand';

export type AssessmentFamily =
  | 'Personalidad'
  | 'Aptitudes'
  | 'Competencias'
  | 'Future Skills';

export interface AssessmentModule {
  id: string;
  name: string;
  family: AssessmentFamily;
  level: string;
  mode: string;
  duration: string;
  durationMin: number;
  status: string;
  methodStatus: string;
  restricted: boolean;
  shortUtility: string;
  whatIs: string;
  measures: string;
  whyImportant: string;
  usefulProfiles: string;
  resultsGenerated: string;
  talentDevelopment: string;
  source: string;
  limitations: string;
}

export type JobCategory =
  | 'Operativos y servicios'
  | 'Administrativos y profesionales'
  | 'Supervisión y coordinación'
  | 'Gerencia y especialistas estratégicos';

export interface JobProfile {
  id: number;
  name: string;
  category: JobCategory;
  desc: string;
  academicProfile: string;
  experienceRef: string;
  functions: string[];
  essentialSkills: string[];
  competencies: string[];
  future: string[];
  modules: string[];
  goal: number[];
  demo: number[];
  custom?: boolean;
}

export type SessionStatus = 'Completada' | 'En progreso' | 'Revisión' | 'Invitada';

export type DescriptiveBand =
  | 'Inicial / Requiere fortalecimiento'
  | 'Básico / En desarrollo'
  | 'Adecuado / Esperado'
  | 'Destacado / Fortaleza'
  | 'Pendiente de aplicación';

export interface ModuleResultMetric {
  code: string;
  name: string;
  scoreLabel: string;
  scoreScale5: number | null;
  expectedScale5: number;
  expectedLabel: string;
  percentage: number;
  pending?: boolean;
  band: DescriptiveBand;
  practicalInterpretation: string;
  tone: 'primary' | 'link' | 'future';
}

export interface DevelopmentActionItem {
  priority: 'Prioridad alta' | 'Prioridad media' | 'Potenciar';
  skill: string;
  action: string;
  howToApply: string;
}

export interface InterviewQuestionItem {
  focus: string;
  question: string;
  whatToObserve: string;
}

export interface ShieldEventLog {
  timestamp: string;
  label: string;
  detail: string;
}

export interface EvaluationSession {
  code: string;
  participantAlias: string;
  profileName: string;
  status: SessionStatus;
  shieldSummary: string;
  shieldBadge: 'Contexto documentado' | 'Registro disponible' | 'Por contextualizar';
  dateLabel: string;
  startedAt?: string;
  completedAt?: string;
  actualDuration?: string;
  modules: string[];
  validity: string;
  extendedTime: boolean;
  timeMode?: 'open' | 'stopwatch' | 'strict';
  timeLimitMinutes?: number;
  aiMode: 'Autónoma' | 'IA autorizada';
  executiveSummary: string;
  sequenceSummary: string;
  participantNote: string;
  reviewerNote: string;
  radarLabels: string[];
  radarValues: number[];
  radarExpectedValues: number[];
  moduleMetrics: ModuleResultMetric[];
  strengths: string;
  devActions: string;
  developmentPlan: DevelopmentActionItem[];
  interviewGuide: InterviewQuestionItem[];
  shieldEvents: ShieldEventLog[];
}

export interface DemoQuestion {
  id: string;
  moduleCode: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}
