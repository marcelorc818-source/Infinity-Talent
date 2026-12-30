import React, { useEffect, useMemo, useState } from 'react';
import { HomePanelButton } from '../components/HomePanelButton';
import { createPortal } from 'react-dom';
import { MotionNumber } from '../components/MotionPrimitives';
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Compass,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { AppRoute, JobCategory, JobProfile } from '../types/infinity';
import { ASSESSMENT_MODULES } from '../data/infinityData';
import { AnimatedBrandIcon, BrandIconName } from '../components/AnimatedBrandIcon';
import { PublicFooter, PublicHeader } from '../components/PublicChrome';
import { OrgShell } from '../components/OrgShell';

interface InfinityFutureProps {
  profiles: JobProfile[];
  inOrgMode: boolean;
  onNavigate: (route: AppRoute) => void;
  onConfigureFutureBattery: (profileName: string, modules: string[]) => void;
}

type HorizonKey = '2025' | '2030' | '2035-2040';

interface FutureCompetencyDetail {
  id: string;
  num: number;
  title: string;
  shortTitle: string;
  icon: BrandIconName;
  summary: string;
  dailyWork: string;
  scenario2035: string;
  trainingActions: [string, string, string];
  relatedModules: string[];
  // Illustrative planning weights (0-100 scale) per horizon: autonomous (no AI) vs AI-assisted
  horizons: Record<HorizonKey, { autonomous: number; aiAssisted: number }>;
}

const HORIZON_OPTIONS: {
  key: HorizonKey;
  label: string;
  badge: string;
  headline: string;
  description: string;
}[] = [
  {
    key: '2025',
    label: 'Base actual (2027)',
    badge: 'Punto de partida',
    headline: 'Dominio humano base con adopción inicial de herramientas de IA',
    description:
      'Punto de partida hoy: cómo se combinan criterio humano e IA en la operación diaria.',
  },
  {
    key: '2030',
    label: 'Transición (2030 · WEF)',
    badge: 'Horizonte WEF / OIT',
    headline: 'Flujos híbridos humano–IA con mayor exigencia de verificación y reskilling',
    description:
      'En línea con el horizonte WEF 2030 y las Habilidades Esenciales OIT, el trabajo combina ejecución autónoma con copilotos especializados, elevando la prioridad de criterio crítico y ética.',
  },
  {
    key: '2035-2040',
    label: 'Escenarios Infinity (2035–2040)',
    badge: 'Planificación prospectiva',
    headline: 'Orquestación consciente de sistemas asistidos con juicio humano irremplazable',
    description:
      'Escenario formativo de largo plazo: las tareas repetitivas se automatizan y el valor diferencial del talento reside en auditar decisiones, liderar personas y sostener estándares éticos.',
  },
];

const FUTURE_COMPETENCIES: FutureCompetencyDetail[] = [
  {
    id: 'pensamiento-critico',
    num: 1,
    title: 'Pensamiento crítico',
    shortTitle: 'Pensamiento crítico',
    icon: 'C02',
    summary: 'Auditar supuestos, detectar sesgos y contrastar evidencias antes de decidir.',
    dailyWork:
      'Implica no dar por válido el primer dato, correo o borrador generado por un sistema. La persona formula preguntas precisas, detecta contradicciones en reportes y separa hechos de suposiciones antes de recomendar una acción.',
    scenario2035:
      'En 2035–2040, gran parte de los análisis preliminares estarán sintetizados por sistemas automatizados. El rol humano se concentra en cuestionar premisas ocultas, detectar alucinaciones y sostener decisiones defendibles ante clientes y auditorías.',
    trainingActions: [
      'Realizar revisiones semanales de casos reales aplicando una lista breve de 3 preguntas de verificación de supuestos.',
      'Practicar «abogado del diablo» constructivo en reuniones de equipo antes de aprobar cambios de proceso.',
      'Documentar qué evidencia respalda cada recomendación importante en informes o correos clave.',
    ],
    relatedModules: ['C02', 'W03', 'F01'],
    horizons: {
      '2025': { autonomous: 74, aiAssisted: 26 },
      '2030': { autonomous: 62, aiAssisted: 58 },
      '2035-2040': { autonomous: 56, aiAssisted: 86 },
    },
  },
  {
    id: 'uso-responsable-ia',
    num: 2,
    title: 'Uso responsable de IA',
    shortTitle: 'Uso responsable IA',
    icon: 'F02',
    summary: 'Distinguir cuándo usar IA, declarar su apoyo y verificar rigurosamente los resultados.',
    dailyWork:
      'Consiste en redactar instrucciones claras, proteger información confidencial de la empresa y clientes al interactuar con herramientas generativas, y validar siempre cifras, citas y tonos antes de enviar cualquier entregable.',
    scenario2035:
      'Para 2035–2040, la alfabetización en IA será tan transversal como el uso actual de hojas de cálculo. La ventaja no estará en «usar IA», sino en orquestarla con transparencia, trazabilidad y respeto a límites legales y organizacionales.',
    trainingActions: [
      'Definir con el equipo una guía clara de semáforo: tareas autónomas (sin IA), tareas asistidas con revisión y datos prohibidos.',
      'Ejecutar talleres prácticos de verificación de borradores generados por IA detectando errores sutiles de datos o contexto.',
      'Adoptar una nota breve de trazabilidad cuando un entregable haya sido asistido con herramientas de IA.',
    ],
    relatedModules: ['F02', 'W05', 'P03'],
    horizons: {
      '2025': { autonomous: 35, aiAssisted: 48 },
      '2030': { autonomous: 44, aiAssisted: 78 },
      '2035-2040': { autonomous: 52, aiAssisted: 94 },
    },
  },
  {
    id: 'adaptabilidad',
    num: 3,
    title: 'Adaptabilidad',
    shortTitle: 'Adaptabilidad',
    icon: 'F01',
    summary: 'Ajustar hábitos, flujos y prioridades con serenidad ante cambios tecnológicos u operativos.',
    dailyWork:
      'Se observa cuando un colaborador recibe un cambio de software, de turno o de procedimiento sin paralizarse: identifica qué se mantiene estable, pide aclaraciones concretas y propone mejoras prácticas durante la transición.',
    scenario2035:
      'Los ciclos de actualización de procesos pasarán de años a trimestres. Equipos con alta adaptabilidad reducirán el desgaste por cambio constante al transformar cada ajuste operativo en aprendizaje estructurado.',
    trainingActions: [
      'Realizar simulaciones breves de cambio de prioridad o rediseño de flujo con retroalimentación posterior sin penalización.',
      'Implementar retrospectivas quincenales de 15 minutos: qué funcionó, qué ajustar y qué apoyo necesita el equipo.',
      'Rotar temporalmente tareas complementarias para ampliar comprensión transversal del área.',
    ],
    relatedModules: ['F01', 'P06', 'W03'],
    horizons: {
      '2025': { autonomous: 68, aiAssisted: 22 },
      '2030': { autonomous: 66, aiAssisted: 48 },
      '2035-2040': { autonomous: 68, aiAssisted: 74 },
    },
  },
  {
    id: 'aprendizaje-continuo',
    num: 4,
    title: 'Aprendizaje continuo',
    shortTitle: 'Aprendizaje continuo',
    icon: 'P07',
    summary: 'Desaprender rutinas obsoletas y adquirir microhabilidades aplicables en el puesto.',
    dailyWork:
      'Implica reservar tiempo intencional para explorar actualizaciones de herramientas, pedir retroalimentación específica sobre puntos de mejora y llevar lo aprendido a un caso concreto del trabajo esa misma semana.',
    scenario2035:
      'En 2035–2040 la formación dejará de ser un evento anual aislado. Cada puesto integrará ciclos continuos de microaprendizaje y actualización asistida que sostengan la empleabilidad a largo plazo en Costa Rica.',
    trainingActions: [
      'Establecer un plan personal de microprácticas de 30 minutos semanales con un objetivo medible a 30 días.',
      'Crear sesiones breves de «aprender enseñando» donde cada persona comparta un truco o aprendizaje útil con su equipo.',
      'Vincular cada módulo evaluado con una acción concreta de práctica supervisada en lugar de cursos genéricos.',
    ],
    relatedModules: ['F01', 'F02', 'P07'],
    horizons: {
      '2025': { autonomous: 64, aiAssisted: 30 },
      '2030': { autonomous: 60, aiAssisted: 62 },
      '2035-2040': { autonomous: 62, aiAssisted: 84 },
    },
  },
  {
    id: 'creatividad-aplicada',
    num: 5,
    title: 'Creatividad aplicada',
    shortTitle: 'Creatividad aplicada',
    icon: 'W05',
    summary: 'Formular soluciones originales y viables frente a restricciones reales de tiempo o recursos.',
    dailyWork:
      'No se limita a áreas de diseño: aparece cuando un supervisor simplifica un registro duplicado, un analista visualiza un cuello de botella de forma más clara o un ejecutivo diseña una propuesta a la medida del cliente.',
    scenario2035:
      'Aunque la IA genere múltiples variantes rápidas, el criterio creativo humano será indispensable para combinar contexto local, empatía con el usuario y restricciones reales del negocio en soluciones diferenciadas.',
    trainingActions: [
      'Abrir espacios mensuales de mejora continua donde cada colaborador proponga una simplificación práctica de su flujo.',
      'Combinar lluvia de ideas autónoma previa con exploración asistida de alternativas para evitar respuestas homogéneas.',
      'Evaluar ideas nuevas con pilotos pequeños de bajo riesgo durante 2 semanas antes de escalar.',
    ],
    relatedModules: ['W05', 'W03', 'F01'],
    horizons: {
      '2025': { autonomous: 72, aiAssisted: 24 },
      '2030': { autonomous: 64, aiAssisted: 56 },
      '2035-2040': { autonomous: 60, aiAssisted: 82 },
    },
  },
  {
    id: 'colaboracion-humana',
    num: 6,
    title: 'Colaboración e influencia humana',
    shortTitle: 'Colaboración e influencia',
    icon: 'P04',
    summary: 'Coordinar equipos híbridos e intergeneracionales con empatía, escucha e influencia constructiva.',
    dailyWork:
      'Se refleja en cómo se manejan desacuerdos entre áreas, cómo se alinea a personas con distintos estilos, cómo se comunican relevos de turno y cómo se mantiene la confianza psicológica en equipos presenciales o remotos.',
    scenario2035:
      'A mayor automatización de tareas técnicas, mayor peso adquiere la calidad de los vínculos y la influencia humana. La cohesión intergeneracional y la contención emocional serán competencias centrales para retener talento y atender clientes.',
    trainingActions: [
      'Estandarizar acuerdos breves de comunicación y traspaso entre turnos o áreas con responsables claros.',
      'Practicar retroalimentación descriptiva e influencia positiva centrada en conductas observables.',
      'Incluir dinámicas de escucha activa y resolución constructiva de conflictos en programas de liderazgo.',
    ],
    relatedModules: ['P04', 'P05', 'W01'],
    horizons: {
      '2025': { autonomous: 86, aiAssisted: 14 },
      '2030': { autonomous: 88, aiAssisted: 28 },
      '2035-2040': { autonomous: 92, aiAssisted: 40 },
    },
  },
  {
    id: 'etica-digital',
    num: 7,
    title: 'Ética digital',
    shortTitle: 'Ética digital',
    icon: 'P03',
    summary: 'Resguardar privacidad, minimizar datos personales y prevenir sesgos automatizados.',
    dailyWork:
      'Implica aplicar en el día a día los principios de la Ley N.° 8968 de Costa Rica: no compartir datos personales innecesarios en chats o herramientas externas, respetar consentimientos y alertar ante usos injustos de información.',
    scenario2035:
      'En 2035–2040, la confianza de clientes y colaboradores dependerá de prácticas verificables de privacidad, gobernanza de datos y supervisión humana sobre cualquier herramienta digital que apoye decisiones sobre personas.',
    trainingActions: [
      'Capacitar al equipo en minimización de datos y manejo responsable de información sensible (referencia Ley N.° 8968).',
      'Revisar dilemas éticos reales en sesiones breves sobre uso de correos, bases de datos y automatización.',
      'Asegurar doble revisión humana siempre que un proceso involucre impacto directo sobre personas o clientes.',
    ],
    relatedModules: ['P03', 'F02', 'C05'],
    horizons: {
      '2025': { autonomous: 66, aiAssisted: 24 },
      '2030': { autonomous: 76, aiAssisted: 52 },
      '2035-2040': { autonomous: 84, aiAssisted: 78 },
    },
  },
  {
    id: 'criterio-datos',
    num: 8,
    title: 'Criterio basado en datos',
    shortTitle: 'Criterio en datos',
    icon: 'C03',
    summary: 'Interpretar tableros e indicadores comprendiendo su contexto, alcance y limitaciones.',
    dailyWork:
      'Significa leer tablas, variaciones porcentuales y KPIs cotidianos sin confundir correlación con causa, verificando la calidad del registro de origen antes de ajustar metas, inventarios o presupuestos.',
    scenario2035:
      'Los indicadores estarán disponibles en tiempo real en casi todos los puestos, desde planta hasta gerencia. La competencia clave será traducir números en acciones proporcionales y humanas sin depender ciegamente de métricas aisladas.',
    trainingActions: [
      'Incorporar lecturas breves de 1 indicador clave por semana explicando qué mide y qué NO mide.',
      'Entrenar la verificación de datos fuente (muestras prácticas de tablas o registros) antes de presentar conclusiones.',
      'Complementar siempre indicadores cuantitativos con contexto cualitativo de operación o servicio.',
    ],
    relatedModules: ['C03', 'C02', 'F02'],
    horizons: {
      '2025': { autonomous: 62, aiAssisted: 34 },
      '2030': { autonomous: 58, aiAssisted: 68 },
      '2035-2040': { autonomous: 56, aiAssisted: 90 },
    },
  },
  {
    id: 'gestion-ambiental',
    num: 9,
    title: 'Gestión ambiental y sostenibilidad',
    shortTitle: 'Gestión ambiental',
    icon: 'eco',
    summary: 'Cumplir prácticas sostenibles, eficiencia energética, clasificación de residuos y reducción de impacto.',
    dailyWork:
      'Se traduce en clasificar residuos correctamente, optimizar el consumo de agua, electricidad e insumos, reducir mermas en planta o bodega y aplicar criterios ambientales al evaluar proveedores y procesos.',
    scenario2035:
      'En 2035–2040, el cumplimiento de prácticas sostenibles, eficiencia energética y trazabilidad verde será estándar operativo en operaciones, logística, manufactura avanzada, servicios generales y compras en Costa Rica.',
    trainingActions: [
      'Aplicar protocolos claros de ahorro de recursos (agua, energía e insumos) con seguimiento visual por área.',
      'Ejecutar rutinas periódicas de clasificación de residuos y reducción de mermas en operación, bodega y servicios.',
      'Incorporar criterios verdes verificables en compras, evaluación de proveedores y rediseño de procesos.',
    ],
    relatedModules: ['P03', 'C05', 'F01'],
    horizons: {
      '2025': { autonomous: 54, aiAssisted: 18 },
      '2030': { autonomous: 68, aiAssisted: 46 },
      '2035-2040': { autonomous: 78, aiAssisted: 70 },
    },
  },
  {
    id: 'ciberseguridad-higiene',
    num: 10,
    title: 'Ciberseguridad e higiene digital',
    shortTitle: 'Ciberseguridad digital',
    icon: 'cyber',
    summary: 'Proteger cuentas, detectar phishing, manejar credenciales seguras y resguardar datos sensibles.',
    dailyWork:
      'Abarca hábitos diarios indispensables: desconfiar de correos o enlaces urgentes sospechosos, activar autenticación en dos pasos (MFA), no reutilizar contraseñas y proteger planillas, expedientes y datos de clientes.',
    scenario2035:
      'En 2035–2040, los intentos de suplantación e ingeniería social serán más realistas por el uso de IA. La primera línea de defensa organizacional será la higiene digital cotidiana de cada persona en finanzas, nómina, soporte y dirección.',
    trainingActions: [
      'Realizar simulacros breves de detección de correos sospechosos (phishing) con retroalimentación formativa inmediata.',
      'Verificar el uso obligatorio de doble autenticación (MFA) y gestores seguros de credenciales en todo el equipo.',
      'Reforzar protocolos prácticos de privacidad y reporte temprano ante incidentes o accesos inusuales.',
    ],
    relatedModules: ['F02', 'C05', 'P03'],
    horizons: {
      '2025': { autonomous: 58, aiAssisted: 28 },
      '2030': { autonomous: 72, aiAssisted: 64 },
      '2035-2040': { autonomous: 82, aiAssisted: 88 },
    },
  },
];

// Trend chart data (illustrative priority 1.0 - 5.0 across 2025 -> 2030 -> 2035 -> 2040)
const TREND_YEARS = ['2027', '2030', '2035', '2040'] as const;

interface TrendSeries {
  id: string;
  label: string;
  color: string;
  values: [number, number, number, number];
}

const TREND_SERIES: TrendSeries[] = [
  {
    id: 'uso-responsable-ia',
    label: 'Uso responsable de IA',
    color: '#6D28D9',
    values: [2.4, 3.8, 4.5, 4.9],
  },
  {
    id: 'ciberseguridad-higiene',
    label: 'Ciberseguridad e higiene digital',
    color: '#0284C7',
    values: [2.8, 3.9, 4.5, 4.8],
  },
  {
    id: 'criterio-datos',
    label: 'Criterio basado en datos',
    color: '#2563EB',
    values: [3.1, 3.9, 4.4, 4.8],
  },
  {
    id: 'adaptabilidad',
    label: 'Adaptabilidad',
    color: '#0F766E',
    values: [3.4, 4.0, 4.4, 4.7],
  },
  {
    id: 'colaboracion-humana',
    label: 'Colaboración e influencia humana',
    color: '#047857',
    values: [3.9, 4.2, 4.5, 4.8],
  },
  {
    id: 'gestion-ambiental',
    label: 'Gestión ambiental y sostenibilidad',
    color: '#16A34A',
    values: [2.5, 3.5, 4.2, 4.6],
  },
  {
    id: 'etica-digital',
    label: 'Ética digital',
    color: '#B45309',
    values: [2.7, 3.6, 4.3, 4.7],
  },
];

interface CostaRicaLevelGuide {
  id: JobCategory;
  shortLabel: string;
  subtitle: string;
  crContext: string;
  topSkillIds: [string, string, string];
  suggestedModules: string[];
  connectionNote: string;
}

const COSTA_RICA_LEVELS: CostaRicaLevelGuide[] = [
  {
    id: 'Operativos y servicios',
    shortLabel: 'Operativos y servicios',
    subtitle: 'Limpieza/Miscelánea, operario, logística, manufactura médica y centro de servicios',
    crContext:
      'En zonas francas, industria alimentaria, servicios generales, comercio y centros compartidos en Costa Rica, la eficiencia energética, clasificación de residuos y la higiene digital en atención al cliente son prioritarias.',
    topSkillIds: ['gestion-ambiental', 'ciberseguridad-higiene', 'adaptabilidad'],
    suggestedModules: ['C05', 'P03', 'P04', 'F01'],
    connectionNote:
      'Conecta con Personal de Limpieza/Miscelánea, Operario, Manufactura médica y Logística (gestión ambiental) y con Agente Bilingüe (higiene digital).',
  },
  {
    id: 'Administrativos y profesionales',
    shortLabel: 'Administrativos y profesionales',
    subtitle: 'Nómina, finanzas, compras, datos, RR. HH., comercial y asistencia de dirección',
    crContext:
      'Los equipos administrativos y financieros en Costa Rica manejan planillas, accesos bancarios, expedientes y proveedores; requieren uso responsable de IA, prevención de phishing y criterio verde en compras.',
    topSkillIds: ['uso-responsable-ia', 'ciberseguridad-higiene', 'gestion-ambiental'],
    suggestedModules: ['F02', 'W05', 'P03', 'C03'],
    connectionNote:
      'Se enlaza con Nómina, Finanzas y Asistente de Dirección (ciberseguridad e higiene digital) y con Analista de Compras (criterio verde en proveeduría).',
  },
  {
    id: 'Supervisión y coordinación',
    shortLabel: 'Supervisión y coordinación',
    subtitle: 'Encargado de bodega, supervisores de planta, operaciones, calidad y proyectos',
    crContext:
      'Las jefaturas intermedias y encargados de bodega lideran reducción de mermas, cumplimiento ambiental, coordinación de equipos híbridos y toma de decisiones bajo presión.',
    topSkillIds: ['colaboracion-humana', 'gestion-ambiental', 'pensamiento-critico'],
    suggestedModules: ['W01', 'W03', 'P06', 'F01'],
    connectionNote:
      'Complementa Encargado de Bodega/Inventarios y Operaciones con sostenibilidad operativa y liderazgo humano de equipos.',
  },
  {
    id: 'Gerencia y especialistas estratégicos',
    shortLabel: 'Gerencia y estrategia',
    subtitle: 'Soporte TI / Ciberseguridad, tecnología, gerencia general, operaciones y RR. HH.',
    crContext:
      'La dirección y los especialistas TI en Costa Rica lideran la defensa ante phishing con IA, cumplimiento de la Ley N.° 8968, metas ambientales corporativas y reskilling estratégico.',
    topSkillIds: ['ciberseguridad-higiene', 'pensamiento-critico', 'etica-digital'],
    suggestedModules: ['W03', 'F01', 'F02', 'P03'],
    connectionNote:
      'Alinea Especialista en Ciberseguridad / Soporte TI y gerencias con gobernanza ética de IA, higiene digital y estrategia sostenible.',
  },
];

const REFERENCE_SOURCES = [
  {
    tag: '39 % cambio hacia 2030',
    title: 'WEF · Future of Jobs Report 2025',
    subtitle: 'Horizonte de transición laboral 2025–2030',
    description:
      'Proyecta que alrededor del 39 % de las competencias centrales cambiará hacia 2030, impulsando pensamiento analítico, resiliencia, alfabetización en IA, ciberseguridad y sostenibilidad ambiental.',
    icon: 'future' as BrandIconName,
    tone: 'violet' as const,
  },
  {
    tag: 'Empleabilidad sostenible',
    title: 'OIT · Habilidades Esenciales 2030',
    subtitle: 'Marco de competencias transversales',
    description:
      'Inspira la capa de habilidades socioemocionales, colaboración e influencia humana, transición verde y aprendizaje a lo largo de la vida aplicables al contexto laboral de Costa Rica.',
    icon: 'team' as BrandIconName,
    tone: 'teal' as const,
  },
  {
    tag: 'Estructura ocupacional',
    title: 'O*NET · Taxonomía ocupacional',
    subtitle: 'Puente entre tareas reales y competencias',
    description:
      'Proporciona la base ordenada de funciones, conocimientos y requisitos que vincula los 30 perfiles profesionales editables con baterías de evaluación coherentes.',
    icon: 'profiles' as BrandIconName,
    tone: 'blue' as const,
  },
];

export const InfinityFuture: React.FC<InfinityFutureProps> = ({
  profiles,
  inOrgMode,
  onNavigate,
  onConfigureFutureBattery,
}) => {
  const [horizon, setHorizon] = useState<HorizonKey>('2035-2040');
  const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);
  const [focusedTrendId, setFocusedTrendId] = useState<string | null>(null);
  const [hoveredYearIdx, setHoveredYearIdx] = useState<number | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<FutureCompetencyDetail | null>(null);
  const [selectedCrLevel, setSelectedCrLevel] = useState<JobCategory>(
    'Administrativos y profesionales'
  );

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedSkill) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSkill(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedSkill]);

  const activeHorizonMeta = useMemo(
    () => HORIZON_OPTIONS.find((h) => h.key === horizon) || HORIZON_OPTIONS[2],
    [horizon]
  );

  const horizonAverages = useMemo(() => {
    const sumAuto = FUTURE_COMPETENCIES.reduce(
      (acc, item) => acc + item.horizons[horizon].autonomous,
      0
    );
    const sumAi = FUTURE_COMPETENCIES.reduce(
      (acc, item) => acc + item.horizons[horizon].aiAssisted,
      0
    );
    return {
      autonomous: Math.round(sumAuto / FUTURE_COMPETENCIES.length),
      aiAssisted: Math.round(sumAi / FUTURE_COMPETENCIES.length),
    };
  }, [horizon]);

  const activeCrGuide = useMemo(
    () =>
      COSTA_RICA_LEVELS.find((l) => l.id === selectedCrLevel) || COSTA_RICA_LEVELS[1],
    [selectedCrLevel]
  );

  const matchingCrProfiles = useMemo(
    () => profiles.filter((p) => p.category === selectedCrLevel),
    [profiles, selectedCrLevel]
  );

  const activeCrSkills = useMemo(
    () =>
      activeCrGuide.topSkillIds
        .map((id) => FUTURE_COMPETENCIES.find((c) => c.id === id))
        .filter((c): c is FutureCompetencyDetail => Boolean(c)),
    [activeCrGuide]
  );

  // Trend chart SVG geometry
  const chartW = 580;
  const chartH = 264;
  const padL = 42;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const yearX = (idx: number) => padL + (idx / (TREND_YEARS.length - 1)) * plotW;
  const valY = (val: number) => padT + ((5 - val) / 4) * plotH; // scale 1.0 to 5.0

  const [isPlayingTrend, setIsPlayingTrend] = useState(false);
  const [barFilter, setBarFilter] = useState<'all' | 'ai' | 'human'>('all');
  const [roleFilter, setRoleFilter] = useState<'all' | 'operativos' | 'admin' | 'comercial' | 'liderazgo'>('all');

  useEffect(() => {
    if (!isPlayingTrend) return;
    setHoveredYearIdx(0);
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      if (step >= TREND_YEARS.length) {
        setIsPlayingTrend(false);
        window.clearInterval(id);
        return;
      }
      setHoveredYearIdx(step);
    }, 850);
    return () => window.clearInterval(id);
  }, [isPlayingTrend]);

  const horizonHighlightYearRange =
    horizon === '2025' ? [0, 0] : horizon === '2030' ? [1, 1] : [2, 3];

  const inspectedSkill =
    FUTURE_COMPETENCIES.find((c) => c.id === (hoveredBarId ?? focusedTrendId)) ??
    FUTURE_COMPETENCIES[0];

  const mainContent = (
    <div className="relative w-full max-w-7xl mx-auto flex flex-col gap-8">
      {/* Aurora ambiental detrás del simulador */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-teal-500/20 blur-3xl opacity-20 animate-[floatSlow_9s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-violet-500/20 blur-3xl opacity-20 animate-[floatSlow_11s_ease-in-out_infinite_1s]" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-indigo-500/20 blur-3xl opacity-20 animate-[floatSlow_10s_ease-in-out_infinite_2s]" />
      </div>
      {/* Top Breadcrumb (Public mode) */}
      {!inOrgMode && (
        <nav
          aria-label="Ubicación actual"
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-1.5 text-sm">
            <HomePanelButton onClick={() => onNavigate('home')} />
            <ChevronRight className="w-4 h-4 text-outline shrink-0" aria-hidden="true" />
            <span className="font-headline text-sm font-bold text-future">
              Infinity Future · 2035–2040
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

      {/* 1. Encabezado ejecutivo + Selector de horizonte (pills) */}
      <section className="bg-surface-card border border-outline-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="flex items-start gap-4 max-w-3xl">
            <AnimatedBrandIcon name="future" size="lg" />
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium">
                <span className="font-label font-semibold text-future">
                  Simulador interactivo · Prospectiva y Desarrollo
                </span>
                <span className="text-outline" aria-hidden="true">
                  ·
                </span>
                <span className="text-text-secondary">
                  Escenarios de planificación formativa (no predicción científica)
                </span>
              </div>
              <h1 className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold tracking-[-0.5px] text-on-surface">
                Infinity Future ·{' '}
                <em className="text-gradient-flow text-gradient-flow-violet">
                  Competencias emergentes 2035–2040
                </em>
              </h1>
              <p className="font-body text-sm sm:text-base text-on-surface/80 leading-6">
                Explora cómo evoluciona el equilibrio entre criterio humano autónomo y trabajo asistido con IA, identifica qué habilidades conviene priorizar por nivel de puesto en Costa Rica y conéctalas directamente con baterías formativas.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onConfigureFutureBattery('Batería prospectiva Future Skills', [
                'F01',
                'F02',
                'W03',
                'W05',
              ])
            }
            className="min-h-[46px] px-5 rounded-lg bg-future text-on-future hover:opacity-95 transition-opacity font-label text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap cursor-pointer shadow-xs"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Configurar batería con Future Skills</span>
          </button>
        </div>

        {/* Guía visual paso a paso: Paso 1 (Tipo de puesto) + Paso 2 (Escenario en el tiempo) */}
        <div className="pt-5 border-t border-outline-subtle flex flex-col gap-5">
          {/* Paso 1 · Elige tu tipo de puesto */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-xs sm:text-sm font-semibold text-teal-300 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-[11px] font-code">
                Paso 1
              </span>
              Elige tu tipo de puesto
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: 'all' as const, label: 'Todos' },
                { id: 'operativos' as const, label: 'Operativos y servicios' },
                { id: 'admin' as const, label: 'Administrativos' },
                { id: 'comercial' as const, label: 'Comercial / Atención' },
                { id: 'liderazgo' as const, label: 'Supervisión y liderazgo' },
              ].map((r) => {
                const active = roleFilter === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRoleFilter(r.id)}
                    className={`px-3 py-2 rounded-xl border text-xs font-label font-semibold transition-all cursor-pointer text-left ${
                      active
                        ? 'bg-teal-500/15 border-teal-400/60 text-white shadow-[0_0_16px_rgba(45,212,191,0.2)]'
                        : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Paso 2 · Elige un escenario en el tiempo (3 tarjetas conic-gradient) */}
          <div className="flex flex-col gap-2.5">
            <span className="font-label text-xs sm:text-sm font-semibold text-violet-300 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-400/30 text-[11px] font-code">
                Paso 2
              </span>
              Elige un escenario en el tiempo
            </span>
            <div
              role="tablist"
              aria-label="Horizonte temporal de competencias"
              className="grid grid-cols-1 md:grid-cols-3 gap-3"
            >
              {HORIZON_OPTIONS.map((opt) => {
                const active = horizon === opt.key;
                const conic =
                  opt.key === '2025'
                    ? 'conic-gradient(from 0deg, #2dd4bf, #06b6d4, #67e8f9, #2dd4bf)'
                    : opt.key === '2030'
                      ? 'conic-gradient(from 0deg, #fbbf24, #f97316, #fde047, #fbbf24)'
                      : 'conic-gradient(from 0deg, #8b5cf6, #d946ef, #c084fc, #8b5cf6)';
                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setHorizon(opt.key)}
                    className={`relative p-[1.5px] rounded-2xl overflow-hidden group text-left cursor-pointer transition-all duration-300 ${
                      active ? 'scale-[1.01] shadow-lg' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-[100%] motion-reduce:animate-none ${
                        active ? 'animate-[spin_3.5s_linear_infinite]' : 'animate-[spin_7s_linear_infinite] opacity-60'
                      }`}
                      style={{ background: conic }}
                    />
                    <span className="relative z-10 flex flex-col gap-1 p-3.5 rounded-[14.5px] bg-[#0c1222]/95 h-full">
                      <span className="font-label text-xs font-bold text-white">{opt.label}</span>
                      <span className="font-body text-[11px] text-slate-300 leading-4">
                        {opt.key === '2025'
                          ? 'Punto de partida hoy: cómo se combinan criterio humano e IA en la operación diaria.'
                          : opt.key === '2030'
                            ? 'Adopción acelerada: la IA asume tareas repetitivas y el humano lidera criterio y supervisión.'
                            : 'Integración madura: las personas dirigen estrategia, ética, creatividad y decisiones complejas.'}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic horizon reading strip */}
          <div className="bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-8 flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-future">
                {activeHorizonMeta.label} · {activeHorizonMeta.badge}
              </span>
              <h2 className="font-title text-base sm:text-lg font-bold text-on-surface">
                {activeHorizonMeta.headline}
              </h2>
              <p className="font-body text-sm text-on-surface/80 leading-6">
                {activeHorizonMeta.description}
              </p>
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 lg:border-l lg:border-outline-subtle lg:pl-5">
              <div className="bg-surface-card border border-outline-subtle rounded-lg p-3">
                <span className="font-label text-[11px] font-medium text-text-secondary block">
                  Peso autónomo (sin IA)
                </span>
                <span className="font-headline text-xl font-bold text-primary tabular-nums">
                  {horizonAverages.autonomous}/100
                </span>
              </div>
              <div className="bg-surface-card border border-future/25 rounded-lg p-3">
                <span className="font-label text-[11px] font-medium text-text-secondary block">
                  Asistido con IA
                </span>
                <span className="font-headline text-xl font-bold text-future tabular-nums">
                  {horizonAverages.aiAssisted}/100
                </span>
              </div>
            </div>
          </div>

          {/* Franja única de 3 KPIs en lenguaje humano */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3.5 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold flex items-center gap-1.5">
                  Brecha promedio
                  <span
                    title="Diferencia entre cuánto cambia el rol al sumar IA vs. solo criterio humano."
                    className="w-4 h-4 rounded-full bg-white/10 text-[10px] inline-flex items-center justify-center text-slate-300 cursor-help"
                  >
                    ?
                  </span>
                </span>
                <span className="font-code text-base font-bold text-violet-300">
                  +{Math.max(0, horizonAverages.aiAssisted - horizonAverages.autonomous)} pts
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-4">
                Diferencia entre cuánto cambia el rol al sumar IA vs. solo criterio humano.
              </p>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3.5 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold flex items-center gap-1.5">
                  Prioridad máxima
                  <span
                    title="Nivel más alto de urgencia formativa entre las 10 competencias (escala 1 a 5)."
                    className="w-4 h-4 rounded-full bg-white/10 text-[10px] inline-flex items-center justify-center text-slate-300 cursor-help"
                  >
                    ?
                  </span>
                </span>
                <span className="font-code text-base font-bold text-teal-300">4.9 / 5.0</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-4">
                Nivel más alto de urgencia formativa entre las 10 competencias (escala 1 a 5).
              </p>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3.5 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-300 font-semibold flex items-center gap-1.5">
                  Impulso IA
                  <span
                    title="Qué tanto peso gana la colaboración con herramientas de IA en este escenario."
                    className="w-4 h-4 rounded-full bg-white/10 text-[10px] inline-flex items-center justify-center text-slate-300 cursor-help"
                  >
                    ?
                  </span>
                </span>
                <span className="font-code text-base font-bold text-cyan-300">{horizonAverages.aiAssisted}%</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-4">
                Qué tanto peso gana la colaboración con herramientas de IA en este escenario.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dos gráficas ejecutivas e interactivas */}
      <section aria-label="Visualizaciones prospectivas" className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Gráfica 1: Barras comparativas (Habilidad autónoma vs Asistida con IA) */}
        <article className="lg:col-span-7 h-full bg-gradient-to-br from-[#0f172a]/90 via-[#0c1222]/95 to-[#090d1a] backdrop-blur-xl border border-white/10 border-t-white/25 hover:border-teal-400/60 hover:shadow-[0_0_30px_rgba(45,212,191,0.22)] transition-all duration-300 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="font-label text-xs font-semibold text-primary">
                  Gráfica 1 · Comparativa por horizonte ({activeHorizonMeta.label})
                </span>
                <h2 className="font-title text-lg font-bold text-on-surface mt-0.5">
                  Habilidad autónoma (sin IA) vs. Habilidad asistida con IA
                </h2>
              </div>
            </div>

            {/* Mini cuadro guía de lectura rápida */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-surface/60 border border-outline-subtle rounded-xl p-3 text-xs">
              <div className="flex items-start gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf] mt-1 shrink-0" aria-hidden="true" />
                <span className="text-on-surface/85 leading-5">
                  <strong className="text-[#2dd4bf]">Autónoma sin IA:</strong> nivel donde el criterio humano sigue siendo central.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#a78bfa] mt-1 shrink-0" aria-hidden="true" />
                <span className="text-on-surface/85 leading-5">
                  <strong className="text-[#a78bfa]">Asistida con IA:</strong> cuánto se potencia esa habilidad al trabajar con IA.
                </span>
              </div>
            </div>

            {/* Filtro rápido de barras */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all' as const, label: 'Todas' },
                { id: 'ai' as const, label: 'Mayor cambio con IA' },
                { id: 'human' as const, label: 'Prioridad humana' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setBarFilter(f.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-label font-semibold border transition-colors cursor-pointer ${
                    barFilter === f.id
                      ? 'bg-teal-500/20 border-teal-400/50 text-teal-200'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Interactive Bar Rows */}
            <div className="flex flex-col gap-1.5 pt-1">
              {FUTURE_COMPETENCIES.filter((skill) => {
                const m = skill.horizons[horizon];
                if (barFilter === 'ai') return m.aiAssisted - m.autonomous >= 15;
                if (barFilter === 'human') return m.autonomous >= m.aiAssisted;
                return true;
              }).map((skill) => {
                const metrics = skill.horizons[horizon];
                const isHovered = hoveredBarId === skill.id;
                const gap = metrics.aiAssisted - metrics.autonomous;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setHoveredBarId(skill.id)}
                    onMouseLeave={() => setHoveredBarId(null)}
                    onFocus={() => setHoveredBarId(skill.id)}
                    onBlur={() => setHoveredBarId(null)}
                    onClick={() => setSelectedSkill(skill)}
                    className={`w-full text-left p-2 rounded-xl border transition-colors cursor-pointer ${
                      isHovered
                        ? 'border-future/40 bg-future-container/25'
                        : 'border-transparent hover:bg-surface/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-title text-[13px] sm:text-sm font-semibold text-on-surface flex items-center gap-2 min-w-0">
                        <span className="font-code text-xs text-future font-bold tabular-nums">
                          {String(skill.num).padStart(2, '0')}
                        </span>
                        <span className="truncate">{skill.title}</span>
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`hidden sm:inline-flex text-[10px] font-code font-semibold px-2 py-0.5 rounded-full border ${
                            gap >= 15
                              ? 'bg-violet-500/15 border-violet-400/30 text-violet-300'
                              : 'bg-teal-500/15 border-teal-400/30 text-teal-300'
                          }`}
                        >
                          {gap >= 15 ? `+${gap} pts con IA` : 'Base humana'}
                        </span>
                        <span className="font-code text-xs tabular-nums flex items-center gap-2">
                          <MotionNumber value={metrics.autonomous} className="text-[#2dd4bf] font-semibold" />
                          <span className="text-outline">/</span>
                          <MotionNumber value={metrics.aiAssisted} className="text-[#a78bfa] font-semibold" />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      {/* Autonomous bar */}
                      <div className="w-full h-2.5 bg-white/[0.06] rounded-full overflow-hidden border border-white/10">
                        <div
                          className="relative h-full bg-gradient-to-r from-cyan-400 to-teal-300 rounded-full shadow-[0_0_12px_rgba(45,212,191,0.5)] transition-all duration-700 ease-out"
                          style={{ width: `${metrics.autonomous}%` }}
                        >
                          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#2dd4bf]" />
                        </div>
                      </div>
                      {/* AI-assisted bar */}
                      <div className="w-full h-2.5 bg-white/[0.06] rounded-full overflow-hidden border border-white/10">
                        <div
                          className="relative h-full bg-gradient-to-r from-violet-500 to-fuchsia-400 rounded-full shadow-[0_0_12px_rgba(167,139,250,0.5)] transition-all duration-700 ease-out"
                          style={{ width: `${metrics.aiAssisted}%` }}
                        >
                          <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#e879f9]" />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center">
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">Brecha promedio</span>
              <span className="font-code text-base font-bold text-violet-300">
                +{Math.max(0, horizonAverages.aiAssisted - horizonAverages.autonomous)} pts
              </span>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center">
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">Prioridad máxima</span>
              <span className="font-code text-base font-bold text-teal-300">4.9 / 5.0</span>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center">
              <span className="block text-[10px] uppercase tracking-wider text-slate-400">Impulso IA</span>
              <span className="font-code text-base font-bold text-cyan-300">{horizonAverages.aiAssisted}%</span>
            </div>
          </div>

          <p className="font-body text-xs text-text-secondary border-t border-outline-subtle pt-3">
            Escala ilustrativa de 0 a 100 para planificación formativa. Las barras muestran la relevancia esperada de la práctica autónoma y la práctica asistida en el horizonte seleccionado.
          </p>
        </article>

        {/* Gráfica 2: Líneas / Áreas de tendencia 2025–2040 */}
        <article className="lg:col-span-5 h-full bg-gradient-to-br from-[#0f172a]/90 via-[#0c1222]/95 to-[#090d1a] backdrop-blur-xl border border-white/10 border-t-white/25 hover:border-teal-400/60 hover:shadow-[0_0_30px_rgba(45,212,191,0.22)] transition-all duration-300 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="font-label text-xs font-semibold text-future">
                  Paso 2 · Gráfica 2 · Evolución 2027–2040
                </span>
                <h2 className="font-title text-lg font-bold text-on-surface mt-0.5">
                  Tendencia ilustrativa de prioridad (escala 1 a 5)
                </h2>
                <p className="font-body text-xs sm:text-[13px] text-text-secondary mt-1">
                  Muestra cómo aumenta la prioridad esperada de cada competencia (escala 1 a 5) según el avance de la IA en el trabajo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlayingTrend(true)}
                disabled={isPlayingTrend}
                className="relative p-[1.5px] rounded-full overflow-hidden shrink-0 cursor-pointer disabled:opacity-50"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[100%] animate-[spin_3.5s_linear_infinite] motion-reduce:animate-none"
                  style={{
                    background: 'conic-gradient(from 0deg, #2dd4bf, #8b5cf6, #06b6d4, #2dd4bf)',
                  }}
                />
                <span className="relative z-10 inline-flex items-center px-3 py-1.5 rounded-full bg-[#0c1222] text-teal-200 text-xs font-label font-semibold">
                  {isPlayingTrend ? 'Reproduciendo...' : '▶ Reproducir 2027 → 2040'}
                </span>
              </button>
            </div>

            {/* Interactive SVG Multi-line Trend Chart */}
            <div className="relative bg-surface/65 border border-outline-subtle rounded-xl p-3">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label="Gráfica de líneas de evolución ilustrativa de prioridad de 7 competencias clave entre 2025 y 2040"
              >
                {/* Selected horizon soft band */}
                <rect
                  x={yearX(horizonHighlightYearRange[0]) - 22}
                  y={padT - 4}
                  width={
                    yearX(horizonHighlightYearRange[1]) -
                    yearX(horizonHighlightYearRange[0]) +
                    44
                  }
                  height={plotH + 8}
                  rx="8"
                  fill="#6D28D9"
                  fillOpacity="0.07"
                />

                {/* Horizontal grid lines 1..5 */}
                {[1, 2, 3, 4, 5].map((tick) => {
                  const y = valY(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="#E2E8F0"
                        strokeWidth="1"
                        strokeDasharray={tick === 1 ? undefined : '3 3'}
                      />
                      <text
                        x={padL - 10}
                        y={y + 4}
                        textAnchor="end"
                        fill="#64748B"
                        fontSize="11"
                        fontFamily="Source Code Pro, monospace"
                        fontWeight="600"
                      >
                        {tick}.0
                      </text>
                    </g>
                  );
                })}

                {/* X-axis year labels */}
                {TREND_YEARS.map((yr, idx) => (
                  <text
                    key={yr}
                    x={yearX(idx)}
                    y={chartH - 8}
                    textAnchor="middle"
                    fill={hoveredYearIdx === idx ? '#6D28D9' : '#0B172B'}
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="Instrument Sans, sans-serif"
                  >
                    {yr}
                  </text>
                ))}

                {/* Soft area under focused series (or AI series by default) */}
                {TREND_SERIES.filter(
                  (s) => s.id === (focusedTrendId || 'uso-responsable-ia')
                ).map((series) => {
                  const pts = series.values
                    .map((v, i) => `${yearX(i)},${valY(v)}`)
                    .join(' ');
                  const areaPath = `M ${yearX(0)},${valY(1)} L ${pts
                    .split(' ')
                    .join(' L ')} L ${yearX(TREND_YEARS.length - 1)},${valY(1)} Z`;
                  return (
                    <path
                      key={`area-${series.id}`}
                      d={areaPath}
                      fill={series.color}
                      fillOpacity="0.11"
                    />
                  );
                })}

                {/* Trend lines + nodes */}
                {TREND_SERIES.map((series) => {
                  const dimmed =
                    focusedTrendId !== null && focusedTrendId !== series.id;
                  const pathD = series.values
                    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${yearX(i)} ${valY(v)}`)
                    .join(' ');
                  return (
                    <g
                      key={series.id}
                      style={{ opacity: dimmed ? 0.2 : 1, transition: 'opacity 200ms ease' }}
                    >
                      <path
                        d={pathD}
                        fill="none"
                        stroke={series.color}
                        strokeWidth={focusedTrendId === series.id ? 3.5 : 2.5}
                        style={{ filter: 'drop-shadow(0 0 6px rgba(45,212,191,0.35))' }}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {series.values.map((v, i) => (
                        <circle
                          key={`${series.id}-${i}`}
                          cx={yearX(i)}
                          cy={valY(v)}
                          r={hoveredYearIdx === i ? 5 : 3.6}
                          fill="#FFFFFF"
                          stroke={series.color}
                          strokeWidth="2.2"
                        />
                      ))}
                    </g>
                  );
                })}

                {/* Interactive hover hit zones per year */}
                {TREND_YEARS.map((yr, idx) => (
                  <rect
                    key={`hit-${yr}`}
                    x={yearX(idx) - 42}
                    y={padT}
                    width={84}
                    height={plotH + 22}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredYearIdx(idx)}
                    onMouseLeave={() => setHoveredYearIdx(null)}
                    onClick={() =>
                      setHoveredYearIdx((curr) => (curr === idx ? null : idx))
                    }
                  />
                ))}
              </svg>

              {/* Dynamic readout strip for hovered year (or 2040 summary) */}
              <div className="mt-2 pt-2.5 border-t border-outline-subtle flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-label font-semibold text-on-surface">
                    Lectura ilustrativa — Año{' '}
                    <span className="font-code text-future">
                      {TREND_YEARS[hoveredYearIdx ?? (horizon === '2025' ? 0 : horizon === '2030' ? 1 : 3)]}
                    </span>
                  </span>
                  {focusedTrendId && (
                    <button
                      type="button"
                      onClick={() => setFocusedTrendId(null)}
                      className="font-label text-xs font-semibold text-link hover:underline cursor-pointer"
                    >
                      Ver las 7 curvas
                    </button>
                  )}
                </div>

                {/* Clickable legend items with live numeric readout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {TREND_SERIES.map((series) => {
                    const yIdx =
                      hoveredYearIdx ??
                      (horizon === '2025' ? 0 : horizon === '2030' ? 1 : 3);
                    const active = focusedTrendId === series.id;
                    return (
                      <button
                        key={series.id}
                        type="button"
                        onClick={() =>
                          setFocusedTrendId((curr) =>
                            curr === series.id ? null : series.id
                          )
                        }
                        className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-future bg-future-container/40'
                            : 'border-outline-subtle bg-surface-card hover:border-outline'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: series.color }}
                            aria-hidden="true"
                          />
                          <span className="font-label text-xs font-medium text-on-surface truncate">
                            {series.label}
                          </span>
                        </span>
                        <span className="font-code text-xs font-bold text-on-surface tabular-nums shrink-0">
                          {series.values[yIdx].toFixed(1)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Barra deslizadora (slider) de años 2027 - 2030 - 2035 - 2040 */}
            <div className="bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-2.5 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px] font-code text-slate-300">
                <span>Año enfocado:</span>
                <span className="text-teal-300 font-bold">
                  {TREND_YEARS[hoveredYearIdx ?? (horizon === '2025' ? 0 : horizon === '2030' ? 1 : 3)]}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={3}
                step={1}
                value={hoveredYearIdx ?? (horizon === '2025' ? 0 : horizon === '2030' ? 1 : 3)}
                onChange={(e) => {
                  const idx = Number(e.target.value);
                  setHoveredYearIdx(idx);
                  if (idx === 0) setHorizon('2025');
                  else if (idx === 1) setHorizon('2030');
                  else setHorizon('2035-2040');
                }}
                aria-label="Seleccionar año en la línea de tiempo 2027 a 2040"
                className="w-full accent-teal-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-code text-slate-400">
                {TREND_YEARS.map((y) => (
                  <span key={y}>{y}</span>
                ))}
              </div>
            </div>

            {/* Inspector interactivo en vivo */}
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[11px] uppercase tracking-wider text-teal-300 font-semibold">
                  Detalle de la competencia seleccionada
                </span>
                <span className="font-code text-xs font-bold text-future">
                  {String(inspectedSkill?.num ?? 1).padStart(2, '0')}
                </span>
              </div>
              <div>
                <h3 className="font-title text-base font-bold text-white">
                  {inspectedSkill?.title ?? 'Competencia'}
                </h3>
                <p className="font-body text-xs text-slate-300 leading-5 mt-1">
                  {inspectedSkill?.summary ?? ''}
                </p>
              </div>
              <div className="bg-future/10 border border-future/25 rounded-lg p-2.5 text-xs">
                <span className="font-label font-semibold text-future block mb-0.5">
                  ¿Por qué cambia entre 2025 y 2040?
                </span>
                <p className="text-slate-200 leading-5">{inspectedSkill?.scenario2035 ?? ''}</p>
              </div>
              <div>
                <span className="font-label text-[11px] font-semibold text-slate-300 block mb-1">
                  3 acciones prácticas:
                </span>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300 leading-5">
                  {(inspectedSkill?.actions ?? []).slice(0, 3).map((act) => (
                    <li key={act}>{act}</li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {(inspectedSkill?.relatedModules ?? []).map((code) => (
                  <span
                    key={code}
                    className="font-code text-[11px] font-semibold px-2 py-0.5 rounded bg-white/10 border border-white/15 text-teal-200"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="font-body text-xs text-text-secondary border-t border-outline-subtle pt-3">
            Nota: los valores son escalas ilustrativas de planificación formativa (1.0–5.0) y no constituyen predicciones científicas ni estadísticas validadas.
          </p>
        </article>
      </section>

      {/* 3. Las 10 competencias emergentes interactivas (tarjetas clicables) */}
      <section aria-labelledby="heading-competencias-future" className="flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="flex flex-col gap-1 max-w-2xl">
            <span className="font-label text-xs sm:text-sm font-semibold text-future">
              Marco prospectivo · 10 competencias emergentes
            </span>
            <h2
              id="heading-competencias-future"
              className="font-headline text-2xl sm:text-[28px] font-bold text-on-surface"
            >
              Explora cada competencia y sus acciones prácticas
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface/80">
              Haz clic en cualquier tarjeta para consultar qué implica en el trabajo diario, su escenario 2035–2040, 3 acciones concretas de formación y los módulos relacionados del catálogo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {FUTURE_COMPETENCIES.map((skill) => {
            const hData = skill.horizons[horizon];
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                className="group relative overflow-hidden text-left bg-gradient-to-br from-[#0f172a]/90 via-[#0c1222]/95 to-[#090d1a] backdrop-blur-xl border border-white/10 border-t-white/25 hover:border-teal-400/60 hover:shadow-[0_0_30px_rgba(45,212,191,0.22)] rounded-2xl p-4 flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-future"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />
                <div className="relative z-10 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 via-purple-600 to-indigo-900 border-t border-white/30 shadow-lg shadow-violet-500/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] flex items-center justify-center">
                      <AnimatedBrandIcon
                        name={skill.icon}
                        tone="violet"
                        size="sm"
                      />
                    </div>
                    <span className="font-code text-xs font-bold text-future bg-future-container/60 px-2 py-0.5 rounded tabular-nums">
                      {String(skill.num).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-title text-base font-bold text-on-surface group-hover:text-future transition-colors">
                      {skill.title}
                    </h3>
                    <p className="font-body text-[13px] sm:text-sm leading-6 text-on-surface/80 mt-1">
                      {skill.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-3 border-t border-outline-subtle">
                  <div className="flex items-center justify-between text-xs font-code tabular-nums">
                    <span className="text-primary font-semibold">
                      Sin IA: {hData.autonomous}
                    </span>
                    <span className="text-future font-semibold">
                      Con IA: {hData.aiAssisted}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {skill.relatedModules.map((code) => (
                        <span
                          key={code}
                          className="font-code text-[11px] font-semibold px-1.5 py-0.5 rounded bg-surface border border-outline-subtle text-on-surface/80"
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                    <span className="font-label text-xs font-semibold text-future inline-flex items-center gap-1 shrink-0">
                      <span>Ver ficha</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Aplicabilidad en Costa Rica (por nivel de puesto) */}
      <section
        aria-labelledby="heading-costa-rica"
        className="bg-surface-card border border-outline-subtle rounded-2xl p-6 sm:p-8 flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <span className="font-label text-xs sm:text-sm font-semibold text-primary">
            Paso 3 · Aplicación práctica en Costa Rica · Conexión con los 30 perfiles
          </span>
          <h2
            id="heading-costa-rica"
            className="font-headline text-2xl sm:text-[28px] font-bold text-on-surface"
          >
            ¿Qué priorizar según el nivel de puesto?
          </h2>
          <p className="font-body text-sm sm:text-base text-on-surface/80 max-w-3xl">
            Filtra por nivel organizacional para identificar las 3 competencias Future prioritarias y revisar cómo se articulan directamente con los 30 perfiles editables de Costa Rica.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 max-w-2xl">
            <div className="bg-surface border border-outline-subtle rounded-lg px-3 py-2 text-xs text-on-surface/85">
              <strong className="text-[#2dd4bf]">1. Elige un nivel organizacional:</strong> selecciona el grupo de puestos abajo.
            </div>
            <div className="bg-surface border border-outline-subtle rounded-lg px-3 py-2 text-xs text-on-surface/85">
              <strong className="text-[#a78bfa]">2. Selecciona un puesto:</strong> arma tu batería desde la lista derecha.
            </div>
          </div>
        </div>

        {/* 4-level quick filter */}
        <div
          role="tablist"
          aria-label="Nivel de puesto en Costa Rica"
          className="flex flex-wrap items-center gap-2"
        >
          {COSTA_RICA_LEVELS.map((lvl) => {
            const active = selectedCrLevel === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCrLevel(lvl.id)}
                className={`min-h-[42px] px-4 rounded-lg font-label text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-night-navy text-white'
                    : 'bg-surface border border-outline-subtle text-on-surface hover:border-primary'
                }`}
              >
                {lvl.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Top 3 competencies + CR context */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-primary">
                {activeCrGuide.shortLabel} · {activeCrGuide.subtitle}
              </span>
              <p className="font-body text-sm text-on-surface/85 leading-6">
                {activeCrGuide.crContext}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-label text-xs font-semibold text-on-surface">
                3 competencias Future recomendadas para este nivel:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeCrSkills.map((skill, idx) => (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className="group text-left bg-surface-card border border-outline-subtle hover:border-future rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-code text-xs font-bold text-future">
                          Prioridad #{idx + 1}
                        </span>
                        <AnimatedBrandIcon
                          name={skill.icon}
                          tone="violet"
                          size="xs"
                          animated={false}
                        />
                      </div>
                      <h3 className="font-title text-sm font-bold text-on-surface group-hover:text-future transition-colors">
                        {skill.title}
                      </h3>
                      <p className="font-body text-xs leading-5 text-on-surface/80">
                        {skill.summary}
                      </p>
                    </div>
                    <span className="font-label text-xs font-semibold text-future inline-flex items-center gap-1">
                      Ver guía práctica →
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="font-body text-xs sm:text-sm text-text-secondary max-w-xl">
                {activeCrGuide.connectionNote}
              </p>
              <button
                type="button"
                onClick={() =>
                  onConfigureFutureBattery(
                    `Batería ${activeCrGuide.shortLabel} + Future`,
                    activeCrGuide.suggestedModules
                  )
                }
                className="min-h-[42px] px-4 rounded-lg bg-primary text-on-primary hover:bg-on-primary-container font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Armar batería para este nivel</span>
              </button>
            </div>
          </div>

          {/* Right: Connected Costa Rica Profiles from the 30 catalog */}
          <div className="lg:col-span-5 bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs sm:text-sm font-semibold text-on-surface">
                Perfiles conectados ({matchingCrProfiles.length})
              </span>
              <button
                type="button"
                onClick={() => onNavigate('profiles')}
                className="font-label text-xs font-semibold text-link hover:underline cursor-pointer"
              >
                Ver los {profiles.length} perfiles →
              </button>
            </div>

            <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-1 scrollbar-dark">
              {matchingCrProfiles.map((prof) => (
                <div
                  key={prof.id}
                  className="bg-surface-card border border-outline-subtle rounded-lg p-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-title text-sm font-semibold text-on-surface truncate">
                      {prof.name}
                    </p>
                    <p className="font-body text-xs text-text-secondary truncate">
                      Future: {prof.future.slice(0, 2).join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onConfigureFutureBattery(prof.name, [
                        ...Array.from(
                          new Set([...prof.modules.slice(0, 3), 'F01', 'F02'])
                        ),
                      ])
                    }
                    className="shrink-0 min-h-[34px] px-2.5 rounded-md border border-outline hover:border-future hover:text-future font-label text-xs font-semibold text-on-surface transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Usar en Wizard
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bloque "Insumos y fuentes de referencia" + CTA Wizard */}
      <section aria-labelledby="heading-fuentes" className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-label text-xs sm:text-sm font-semibold text-future">
            Sustento conceptual transparente
          </span>
          <h2
            id="heading-fuentes"
            className="font-headline text-2xl font-bold text-on-surface"
          >
            Insumos y fuentes de referencia
          </h2>
          <p className="font-body text-sm text-text-secondary">
            Infinity Future combina marcos públicos de referencia internacional (WEF Future of Jobs Report 2025 y OIT Habilidades Esenciales 2030) adaptados al mercado laboral de Costa Rica para fines de orientación formativa.
          </p>
        </div>

        <div className="bg-future-container/35 border border-future/25 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-surface-card border border-future/20 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-future" aria-hidden="true" />
          </div>
          <p className="font-body text-sm leading-6 text-on-surface/90">
            <strong className="font-semibold text-on-surface">
              Referencia clave (WEF Future of Jobs Report 2025):
            </strong>{' '}
            se estima que alrededor del{' '}
            <strong className="font-semibold text-future">
              39 % de las competencias centrales cambiará hacia 2030
            </strong>
            . Los escenarios 2035–2040 de Infinity Future son{' '}
            <strong className="font-semibold text-on-surface">
              referencias de planificación formativa
            </strong>{' '}
            para orientar capacitación y desarrollo, y no constituyen predicciones científicas validadas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {REFERENCE_SOURCES.map((src) => (
            <article
              key={src.title}
              className="bg-surface-card border border-outline-subtle rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <AnimatedBrandIcon name={src.icon} tone={src.tone} size="md" animated={false} />
                <span className="font-label text-xs font-semibold text-text-secondary bg-surface px-2.5 py-1 rounded border border-outline-subtle">
                  {src.tag}
                </span>
              </div>
              <div>
                <h3 className="font-title text-base font-bold text-on-surface">
                  {src.title}
                </h3>
                <p className="font-label text-xs font-medium text-primary mt-0.5">
                  {src.subtitle}
                </p>
              </div>
              <p className="font-body text-sm leading-6 text-on-surface/80">
                {src.description}
              </p>
            </article>
          ))}
        </div>

        {/* Executive CTA Banner to Wizard */}
        <div className="bg-night-navy text-on-night-navy border border-future/35 rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-2xl">
            <AnimatedBrandIcon name="wizard" tone="violet" size="md" surface="dark" />
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-semibold text-luminous-teal">
                Del diagnóstico prospectivo a la acción formativa
              </span>
              <h3 className="font-headline text-xl font-bold text-white">
                Lleva Future Skills a tu próxima batería de evaluación
              </h3>
              <p className="font-body text-sm text-on-night-navy/85">
                Combina F01 (Adaptabilidad y aprendizaje), F02 (Competencia digital e IA) y F03 (Trabajo híbrido) con cualquiera de las 21 evaluaciones del catálogo y 30 perfiles de Costa Rica.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="min-h-[46px] px-4 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/20 font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Ver catálogo (21)</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onConfigureFutureBattery('Batería prospectiva Future Skills', [
                  'F01',
                  'F02',
                  'W03',
                  'W05',
                ])
              }
              className="min-h-[46px] px-5 rounded-lg bg-luminous-teal text-night-navy hover:opacity-95 font-label text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Configurar batería con Future Skills</span>
            </button>
          </div>
        </div>
      </section>

      {/* Modal interactivo de detalle de competencia */}
      {selectedSkill &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="future-skill-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedSkill(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setSelectedSkill(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          >
            <div className="bg-[#0c1222] border border-violet-400/30 rounded-3xl shadow-2xl shadow-violet-950/40 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 flex flex-col gap-5">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-outline-subtle pb-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <AnimatedBrandIcon
                  name={selectedSkill.icon}
                  tone="violet"
                  size="lg"
                  animated={false}
                />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-code text-xs font-semibold text-future">
                    Infinity Future · Competencia {String(selectedSkill.num).padStart(2, '0')} de 10
                  </span>
                  <h2
                    id="future-skill-modal-title"
                    className="font-headline text-xl sm:text-2xl font-bold text-on-surface"
                  >
                    {selectedSkill.title}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Cerrar ficha de competencia"
                className="w-10 h-10 rounded-lg border border-outline-subtle flex items-center justify-center text-on-surface hover:bg-surface shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* (a) Trabajo diario & (b) Escenario 2035-2040 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              <div className="bg-surface border border-outline-subtle rounded-xl p-4 flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-primary">
                  Qué implica en el trabajo diario
                </span>
                <p className="font-body text-sm leading-6 text-on-surface/85">
                  {selectedSkill.dailyWork}
                </p>
              </div>
              <div className="bg-future-container/35 border border-future/25 rounded-xl p-4 flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-future">
                  Escenario formativo 2035–2040
                </span>
                <p className="font-body text-sm leading-6 text-on-surface/85">
                  {selectedSkill.scenario2035}
                </p>
              </div>
            </div>

            {/* (c) 3 acciones prácticas de formación */}
            <div className="bg-surface border border-outline-subtle rounded-xl p-4 sm:p-5 flex flex-col gap-3">
              <span className="font-label text-sm font-bold text-on-surface">
                3 acciones prácticas de formación (30–90 días)
              </span>
              <ol className="flex flex-col gap-2.5">
                {selectedSkill.trainingActions.map((act, idx) => (
                  <li key={act} className="flex items-start gap-3 text-sm text-on-surface/85 leading-6">
                    <span className="font-code text-xs font-bold text-future bg-future-container/70 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{act}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* (d) Evaluaciones relacionadas */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-sm font-bold text-on-surface">
                Evaluaciones relacionadas en el catálogo
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {selectedSkill.relatedModules.map((code) => {
                  const mod = ASSESSMENT_MODULES.find((m) => m.id === code);
                  const isAi = mod?.mode === 'IA autorizada';
                  return (
                    <div
                      key={code}
                      className="bg-surface border border-outline-subtle rounded-lg p-3 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-code text-xs font-bold text-primary">
                          {code}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-label font-semibold px-1.5 py-0.5 rounded ${
                            isAi
                              ? 'bg-future-container text-future'
                              : 'bg-surface-card text-text-secondary border border-outline-subtle'
                          }`}
                        >
                          {isAi ? (
                            <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                          ) : (
                            <ShieldCheck className="w-2.5 h-2.5 text-link" aria-hidden="true" />
                          )}
                          {isAi ? 'IA permitida' : 'Sin IA'}
                        </span>
                      </div>
                      <span className="font-title text-xs font-semibold text-on-surface leading-snug">
                        {mod ? mod.name : 'Módulo relacionado'}
                      </span>
                      {mod && (
                        <span className="font-code text-[11px] text-text-secondary tabular-nums">
                          ~{mod.duration}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Footer CTAs */}
            <div className="pt-3 border-t border-outline-subtle flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedSkill(null);
                  onNavigate('catalog');
                }}
                className="min-h-[44px] px-4 rounded-lg border border-outline text-on-surface hover:border-primary font-label text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver en catálogo (21)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const mods = selectedSkill.relatedModules;
                  const title = `Batería Future · ${selectedSkill.title}`;
                  setSelectedSkill(null);
                  onConfigureFutureBattery(title, mods);
                }}
                className="min-h-[44px] px-5 rounded-lg bg-future text-on-future hover:opacity-95 font-label text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Configurar batería con {selectedSkill.relatedModules.join(', ')}</span>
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
        activeRoute="future"
        onNavigate={onNavigate}
        profileCount={profiles.length}
        sectionLabel="Infinity Future · 2035–2040"
        primaryActionLabel="Configurar Future"
        onPrimaryAction={() =>
          onConfigureFutureBattery('Batería prospectiva Future Skills', [
            'F01',
            'F02',
            'W03',
            'W05',
          ])
        }
      >
        {mainContent}
      </OrgShell>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader
        currentRoute="future"
        onNavigate={onNavigate}
        showBanner={false}
      />
      <main className="flex-1 w-full px-4 sm:px-6 py-8 lg:py-10 anim-enter">
        {mainContent}
      </main>
      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
};
