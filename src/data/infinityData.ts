import {
  AssessmentModule,
  DemoQuestion,
  EvaluationSession,
  JobCategory,
  JobProfile,
} from '../types/infinity';

export const HERO_TEAM_IMAGE = '/src/assets/images/hero_latam_team_1797896594074.jpg';
export const SPHERE_3D_IMAGE = '/src/assets/images/isotipo_3d_esfera_1797896594626.jpg';

export interface HeroCarouselSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  tag: string;
}

export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'team-collab',
    image: '/src/assets/images/hero_latam_team_1797896594074.jpg',
    alt: 'Equipo multidisciplinario latinoamericano colaborando en una mesa de trabajo luminosa',
    tag: 'Trabajo en equipo',
    caption: 'Evaluación colaborativa y desarrollo de competencias por puesto',
  },
  {
    id: 'mentoring-1on1',
    image: '/src/assets/images/hr_mentoring_latam_1797952690337.jpg',
    alt: 'Líder de recursos humanos y colaborador en sesión de mentoría y retroalimentación uno a uno',
    tag: 'Mentoría 1 a 1',
    caption: 'Conversaciones formativas basadas en fortalezas y contexto humano',
  },
  {
    id: 'analytics-laptop',
    image: '/src/assets/images/hr_analytics_latam_1797952690314.jpg',
    alt: 'Especialista de talento humano analizando indicadores descriptivos de competencias en laptop',
    tag: 'Analítica descriptiva',
    caption: 'Informes claros con unidades explícitas, sin rankings automáticos',
  },
  {
    id: 'operations-coord',
    image: '/src/assets/images/hr_operations_latam_1797952689948.jpg',
    alt: 'Coordinadora operativa y equipo revisando procesos modernos en tableta digital',
    tag: 'Operación moderna',
    caption: 'Instrumentos aplicables desde roles operativos hasta liderazgo estratégico',
  },
];

export const JOB_CATEGORIES: JobCategory[] = [
  'Operativos y servicios',
  'Administrativos y profesionales',
  'Supervisión y coordinación',
  'Gerencia y especialistas estratégicos',
];

export const ASSESSMENT_MODULES: AssessmentModule[] = [
  {
    id: 'P01',
    name: 'Personalidad (IPIP Big Five)',
    family: 'Personalidad',
    level: 'Gerencial',
    mode: 'Práctica',
    duration: '12 min',
    durationMin: 12,
    status: 'Instrumento de referencia abierta',
    methodStatus: 'Basado en IPIP-50 de dominio público; requiere revisión profesional antes de uso formal.',
    restricted: false,
    shortUtility:
      'Ayuda a conocer el estilo de trabajo, apertura y forma de colaborar de cada persona para orientar su desarrollo.',
    whatIs:
      'Cuestionario descriptivo basado en los cinco grandes rasgos de personalidad (modelo de referencia abierta IPIP-50).',
    measures:
      'Extraversión, amabilidad, responsabilidad, estabilidad emocional y apertura a nuevas experiencias.',
    whyImportant:
      'Facilita conversaciones de acompañamiento y autoconocimiento sobre cómo prefiere trabajar e interactuar una persona.',
    usefulProfiles: 'Gerencia, Supervisión, Recursos Humanos y desarrollo de liderazgo.',
    resultsGenerated:
      'Perfil descriptivo en 5 dimensiones sin etiquetas de «bueno/malo» ni puntajes de descarte.',
    talentDevelopment:
      'Permite adaptar planes de mentoría, comunicación de equipo y asignación de retos formativos.',
    source: 'IPIP-50 en español (dominio público).',
    limitations: 'No predice desempeño laboral por sí solo ni sustituye entrevistas estructuradas.',
  },
  {
    id: 'P02',
    name: 'Estilos de comportamiento',
    family: 'Personalidad',
    level: 'Supervisor/Coordinador',
    mode: 'Práctica',
    duration: '10 min',
    durationMin: 10,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento en versión piloto (referencia Libre-DISC; no equivale a DISC comercial).',
    restricted: false,
    shortUtility:
      'Muestra preferencias cotidianas de comunicación y ritmo de trabajo para mejorar la coordinación entre equipos.',
    whatIs:
      'Exploración breve de tendencias conductuales en entornos de colaboración y toma de iniciativa.',
    measures:
      'Preferencias de ritmo, enfoque en tareas vs. personas y estilo de respuesta ante cambios.',
    whyImportant:
      'Ayuda a supervisores y equipos a entender cómo comunicarse con mayor claridad y menos fricción.',
    usefulProfiles: 'Supervisión de personal, Coordinación de proyectos y Servicio al cliente.',
    resultsGenerated:
      'Mapa descriptivo de estilo comunicativo y recomendaciones prácticas de trabajo conjunto.',
    talentDevelopment:
      'Fortalece la cohesión del equipo y la retroalimentación adaptada a cada colaborador.',
    source: 'Original Infinity Talent / referencia Libre-DISC.',
    limitations:
      'Versión piloto formativa; no equivale a herramientas comerciales registradas ni clasifica personas.',
  },
  {
    id: 'P03',
    name: 'Valores laborales',
    family: 'Personalidad',
    level: 'Administrativo/Técnico',
    mode: 'Autónoma',
    duration: '10 min',
    durationMin: 10,
    status: 'Evaluación situacional',
    methodStatus: 'Instrumento situacional en versión piloto; no es un detector de honestidad.',
    restricted: false,
    shortUtility:
      'Explora qué prioriza una persona ante dilemas cotidianos de calidad, transparencia y cumplimiento.',
    whatIs:
      'Serie de casos breves situacionales sobre decisiones éticas y apego a procedimientos en el trabajo.',
    measures:
      'Criterio de priorización ante transparencia, calidad del registro y responsabilidad operativa.',
    whyImportant:
      'Permite conversar sobre expectativas éticas reales del puesto antes o durante el onboarding.',
    usefulProfiles: 'Calidad y cumplimiento, Analista financiero, Auxiliar administrativo y Caja.',
    resultsGenerated:
      'Tendencias de criterio ante dilemas situacionales para diálogo con liderazgo.',
    talentDevelopment:
      'Orienta inducciones en cultura organizacional y toma de decisiones responsables.',
    source: 'Original Infinity Talent.',
    limitations: 'No mide integridad absoluta ni funciona como polígrafo o filtro automático.',
  },
  {
    id: 'P04',
    name: 'Colaboración',
    family: 'Personalidad',
    level: 'Operativo',
    mode: 'Autónoma',
    duration: '8 min',
    durationMin: 8,
    status: 'Evaluación situacional',
    methodStatus: 'Instrumento situacional en versión piloto.',
    restricted: false,
    shortUtility:
      'Observa cómo responde la persona cuando debe coordinar entregas, escuchar y resolver desacuerdos.',
    whatIs: 'Casos prácticos de coordinación entre turnos y áreas con prioridades compartidas.',
    measures:
      'Disposición para compartir información, escucha activa y manejo constructivo de diferencias.',
    whyImportant:
      'La coordinación fluida reduce errores entre turnos y mejora el clima diario del equipo.',
    usefulProfiles: 'Operario de producción, Logística, Servicio al cliente y Recursos Humanos.',
    resultsGenerated:
      'Indicadores descriptivos de colaboración y sugerencias de hábitos de comunicación.',
    talentDevelopment: 'Apoya talleres de trabajo en equipo y acuerdos claros entre áreas.',
    source: 'Original Infinity Talent.',
    limitations:
      'Refleja respuestas ante escenarios escritos; debe complementarse con observación en puesto.',
  },
  {
    id: 'P05',
    name: 'Inteligencia Emocional',
    family: 'Personalidad',
    level: 'Administrativo/Técnico',
    mode: 'Autónoma',
    duration: '12 min',
    durationMin: 12,
    status: 'Evaluación situacional',
    methodStatus: 'Evaluación situacional en versión piloto.',
    restricted: false,
    shortUtility:
      'Evalúa autorregulación, empatía y manejo de presión en entornos de equipo y atención.',
    whatIs:
      'Escenarios cotidianos de interacción interpersonal, contención emocional y conversaciones complejas en el trabajo.',
    measures:
      'Autorregulación ante tensión, empatía práctica, lectura del clima de equipo y respuesta constructiva.',
    whyImportant:
      'Favorece climas laborales saludables, atención respetuosa a clientes y liderazgo emocionalmente estable.',
    usefulProfiles:
      'Servicio al cliente, Supervisión de personal, Recursos Humanos, Ventas y Coordinación de equipos.',
    resultsGenerated:
      'Perfil descriptivo de autorregulación y empatía aplicada con sugerencias de comunicación diaria.',
    talentDevelopment:
      'Base para talleres de conversación difícil, manejo emocional y liderazgo cercano.',
    source: 'Original Infinity Talent (marco situacional de competencias socioemocionales).',
    limitations:
      'Versión piloto formativa; no constituye evaluación clínica ni mide rasgos diagnósticos.',
  },
  {
    id: 'P06',
    name: 'Conductas bajo presión (Factores de riesgo)',
    family: 'Personalidad',
    level: 'Supervisor/Coordinador',
    mode: 'Autónoma',
    duration: '10 min',
    durationMin: 10,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento experimental en desarrollo para acompañamiento de liderazgo.',
    restricted: false,
    shortUtility:
      'Identifica tendencias conductuales que pueden aparecer ante sobrecarga, estrés o urgencia (útil para supervisión y liderazgo).',
    whatIs:
      'Casos situacionales de alta demanda operativa, plazos ajustados y toma de decisiones con información incompleta.',
    measures:
      'Reacciones habituales ante estrés: rigidez, microgestión, evasión, impulsividad o búsqueda de apoyo.',
    whyImportant:
      'Ayuda a prevenir desgaste y conductas reactivas en roles de supervisión, coordinación y alta responsabilidad.',
    usefulProfiles:
      'Supervisor de personal, Coordinador de operaciones, Jefaturas, Gerencias y Gestión de proyectos.',
    resultsGenerated:
      'Mapa descriptivo de detonadores de presión y estrategias preventivas de autocuidado y delegación.',
    talentDevelopment:
      'Orienta sesiones de coaching ejecutivo y planes de gestión de carga laboral en equipos líderes.',
    source: 'Original Infinity Talent (enfoque preventivo de liderazgo bajo presión).',
    limitations:
      'Instrumento experimental/en desarrollo; nunca debe usarse como etiqueta excluyente ni filtro automático.',
  },
  {
    id: 'P07',
    name: 'Motivadores laborales y anclas de carrera',
    family: 'Personalidad',
    level: 'Administrativo/Técnico',
    mode: 'Autónoma',
    duration: '10 min',
    durationMin: 10,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Evaluación de desarrollo en versión piloto orientada a retención y ajuste puesto-persona.',
    restricted: false,
    shortUtility:
      'Explora qué impulsa a la persona (autonomía, estabilidad, reto, reconocimiento, propósito) para mejorar ajuste puesto–persona y retención.',
    whatIs:
      'Cuestionario formativo de preferencias laborales y prioridades de crecimiento profesional a mediano plazo.',
    measures:
      'Peso relativo de cinco motivadores clave: autonomía, estabilidad, reto técnico, reconocimiento y propósito.',
    whyImportant:
      'Permite alinear las expectativas reales del puesto con lo que genera compromiso sostenible y permanencia.',
    usefulProfiles:
      'Todos los niveles, especialmente especialistas técnicos, roles comerciales, talento clave y planes de carrera.',
    resultsGenerated:
      'Gráfico descriptivo de motivadores principales y guía de conversación para onboarding y desarrollo.',
    talentDevelopment:
      'Facilita conversaciones de carrera, diseño de retos a 90 días y estrategias realistas de retención.',
    source: 'Original Infinity Talent (marco formativo de motivadores laborales).',
    limitations:
      'Los motivadores cambian según la etapa de vida y el contexto del equipo; deben revisarse periódicamente.',
  },
  {
    id: 'P08',
    name: '16 Factores de Personalidad (IPIP-16PF)',
    family: 'Personalidad',
    level: 'Operativo/Gerencial',
    mode: 'Autónoma',
    duration: '14 min',
    durationMin: 14,
    status: 'Disponible en catálogo',
    methodStatus: 'Versión optimizada de 32 ítems (escalas preliminares IPIP-16PF) en escala Sten 1–10.',
    restricted: false,
    shortUtility:
      'Explora 16 factores de personalidad laboral (Afectuosidad, Estabilidad, Dominancia, Reglas, Apertura, Perfeccionismo y más).',
    whatIs: '32 ítems Likert (2 por factor) basados en las escalas preliminares IPIP-16PF.',
    measures: '16 factores de personalidad laboral normalizados en escala 1.0–5.0 y Sten (1–10).',
    whyImportant:
      'Ofrece un mapa granular de estilo interpersonal, manejo emocional y método de trabajo.',
    usefulProfiles: 'Liderazgo, Comercial, Talento Humano, Analistas y Supervisión.',
    resultsGenerated: 'Perfil descriptivo de 16 factores en escala Sten (1–10) sin diagnósticos clínicos.',
    talentDevelopment: 'Base para planes de desarrollo y conversaciones de acompañamiento.',
    source: 'IPIP-16PF (escala abierta preliminar).',
    limitations: 'Evaluación formativa de referencia; no constituye diagnóstico clínico.',
  },
  {
    id: 'C01',
    name: 'Razonamiento espacial y de diagramas',
    family: 'Aptitudes',
    level: 'Operativo/Técnico',
    mode: 'Autónoma',
    duration: '12 min',
    durationMin: 12,
    status: 'Disponible en catálogo',
    methodStatus: 'Instrumento propio de opción múltiple en versión formativa.',
    restricted: false,
    shortUtility:
      'Evalúa la capacidad para interpretar rotaciones espaciales, secuencias visuales y diagramas de flujo operativos.',
    whatIs: '10 ítems propios de opción múltiple con secuencias visuales, rotaciones y diagramas de flujo.',
    measures: 'Rotación espacial, lectura de diagramas de flujo y secuencias visuales.',
    whyImportant:
      'Resulta útil en logística, planta, soporte técnico y diseño de flujos operativos.',
    usefulProfiles: 'Operario de producción, Logística, Bodega, Soporte técnico y Calidad.',
    resultsGenerated:
      'Porcentaje de aciertos y lectura descriptiva en escala 1.0–5.0.',
    talentDevelopment:
      'Orienta apoyos visuales y capacitación en lectura de procesos.',
    source: 'Original Infinity Talent (ítems propios).',
    limitations:
      'Evaluación formativa orientada a referencia de habilidades visuales y de flujo.',
  },
  {
    id: 'C02',
    name: 'Razonamiento lógico',
    family: 'Aptitudes',
    level: 'Operativo',
    mode: 'Autónoma',
    duration: '12 min',
    durationMin: 12,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento experimental en versión piloto.',
    restricted: false,
    shortUtility:
      'Mide con qué claridad la persona sigue secuencias, reglas operativas y pasos de verificación.',
    whatIs: 'Ejercicios prácticos de deducción secuencial aplicados a flujos reales de trabajo.',
    measures: 'Consistencia lógica al aplicar condiciones, prioridades y restricciones.',
    whyImportant: 'Ayuda a prevenir errores en procesos que dependen de seguir un orden exacto.',
    usefulProfiles: 'Operario de producción, Técnico de mantenimiento, Logística y Calidad.',
    resultsGenerated:
      'Conteo descriptivo de aciertos y áreas de fortalecimiento en lectura de reglas.',
    talentDevelopment:
      'Guía capacitaciones prácticas sobre procedimientos estándar y diagnóstico.',
    source: 'Original Infinity Talent.',
    limitations: 'Versión piloto; no constituye una prueba cognitiva clínica ni estandarizada.',
  },
  {
    id: 'C03',
    name: 'Razonamiento numérico',
    family: 'Aptitudes',
    level: 'Administrativo/Técnico',
    mode: 'Autónoma',
    duration: '12 min',
    durationMin: 12,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento experimental en versión piloto.',
    restricted: false,
    shortUtility:
      'Valora la soltura para interpretar tablas, porcentajes, inventarios y cálculos cotidianos del puesto.',
    whatIs: 'Problemas breves de aritmética aplicada e interpretación de indicadores básicos.',
    measures: 'Cálculo práctico, proporciones, variaciones porcentuales y lectura de tablas.',
    whyImportant:
      'Brinda confianza operativa en tareas de presupuestos, caja, inventarios y análisis.',
    usefulProfiles: 'Analista financiero, Analista de datos, Vendedor/Cajero y Logística.',
    resultsGenerated:
      'Desempeño descriptivo por tipo de ejercicio numérico (sin comparaciones normativas).',
    talentDevelopment:
      'Permite enfocar refuerzos en lectura de indicadores y manejo numérico aplicado.',
    source: 'Original Infinity Talent.',
    limitations: 'Versión piloto enfocada en tareas cotidianas; no mide matemática avanzada.',
  },
  {
    id: 'C04',
    name: 'Razonamiento verbal',
    family: 'Aptitudes',
    level: 'Operativo',
    mode: 'Autónoma',
    duration: '10 min',
    durationMin: 10,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento experimental en versión piloto.',
    restricted: false,
    shortUtility:
      'Comprueba la comprensión precisa de instrucciones, correos y protocolos con excepciones.',
    whatIs:
      'Lecturas breves de contexto laboral seguidas de preguntas sobre idea principal y excepciones.',
    measures: 'Comprensión lectora funcional y detección de detalles críticos en instrucciones.',
    whyImportant:
      'Reduce malentendidos en políticas internas, atención a clientes y manuales operativos.',
    usefulProfiles: 'Auxiliar administrativo, Servicio al cliente, Analista de datos y Operativos.',
    resultsGenerated:
      'Resumen descriptivo de comprensión de textos y atención a instrucciones.',
    talentDevelopment: 'Apoya prácticas de comunicación escrita clara y lectura estructurada.',
    source: 'Original Infinity Talent.',
    limitations: 'Versión piloto; considerar contexto de idioma y accesibilidad de lectura.',
  },
  {
    id: 'C05',
    name: 'Atención al detalle',
    family: 'Aptitudes',
    level: 'Operativo',
    mode: 'Autónoma',
    duration: '8 min',
    durationMin: 8,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento experimental en versión piloto.',
    restricted: false,
    shortUtility:
      'Identifica la precisión al comparar códigos, guías de despacho y registros administrativos.',
    whatIs: 'Comparaciones visuales accesibles de pares de códigos, montos y referencias.',
    measures: 'Exactitud y ritmo de verificación al detectar discrepancias sutiles.',
    whyImportant:
      'Es clave en puestos donde un dígito o código incorrecto genera reprocesos o pérdidas.',
    usefulProfiles: 'Operario de producción, Logística, Auxiliar administrativo y Calidad.',
    resultsGenerated:
      'Tasa descriptiva de precisión y recomendaciones de doble verificación.',
    talentDevelopment: 'Fomenta hábitos de revisión pausada y listas de chequeo.',
    source: 'Original Infinity Talent.',
    limitations: 'Versión piloto; no debe aplicarse con cronómetros punitivos.',
  },
  {
    id: 'W01',
    name: 'Liderazgo y supervisión',
    family: 'Competencias',
    level: 'Supervisor/Coordinador',
    mode: 'Autónoma',
    duration: '15 min',
    durationMin: 15,
    status: 'Evaluación situacional',
    methodStatus: 'Evaluación situacional en versión piloto.',
    restricted: false,
    shortUtility:
      'Explora cómo acompaña el líder a su equipo, da retroalimentación y maneja incidencias.',
    whatIs:
      'Escenarios realistas de conducción de equipos, delegación y conversaciones difíciles.',
    measures: 'Criterio de acompañamiento, claridad al delegar y equidad ante errores.',
    whyImportant:
      'Un liderazgo claro y humano impacta directamente la retención y el desempeño del equipo.',
    usefulProfiles: 'Supervisor de personal, Coordinador de operaciones y Gerencias.',
    resultsGenerated:
      'Fortalezas de estilo de liderazgo y sugerencias prácticas de retroalimentación.',
    talentDevelopment: 'Base para escuelas de supervisores y coaching de liderazgo cercano.',
    source: 'Original Infinity Talent.',
    limitations:
      'Versión piloto; evalúa criterio situacional escrito, no desempeño observado en vivo.',
  },
  {
    id: 'W02',
    name: 'Servicio al cliente',
    family: 'Competencias',
    level: 'Administrativo/Técnico',
    mode: 'Autónoma',
    duration: '12 min',
    durationMin: 12,
    status: 'Evaluación situacional',
    methodStatus: 'Evaluación situacional en versión piloto.',
    restricted: false,
    shortUtility:
      'Muestra cómo responde la persona ante reclamos, dudas y solicitudes manteniendo empatía y claridad.',
    whatIs:
      'Simulaciones de atención multicanal con clientes que requieren contención y solución.',
    measures: 'Empatía comunicativa, escucha de la necesidad real y seguimiento de acuerdos.',
    whyImportant: 'Mejora la experiencia del cliente y fortalece la confianza en la marca.',
    usefulProfiles: 'Servicio al cliente, Vendedor de tienda y Ejecutivo comercial.',
    resultsGenerated: 'Mapa de habilidades de comunicación y manejo de situaciones tensas.',
    talentDevelopment: 'Orienta entrenamientos en escucha activa y respuestas resolutivas.',
    source: 'Original Infinity Talent.',
    limitations: 'Versión piloto; complementar con role-play o escucha de llamadas reales.',
  },
  {
    id: 'W03',
    name: 'Toma de decisiones',
    family: 'Competencias',
    level: 'Supervisor/Coordinador',
    mode: 'Autónoma',
    duration: '14 min',
    durationMin: 14,
    status: 'Evaluación situacional',
    methodStatus: 'Evaluación situacional en versión piloto.',
    restricted: false,
    shortUtility:
      'Ayuda a entender cómo prioriza tareas urgentes, evalúa riesgos y justifica sus elecciones.',
    whatIs: 'Casos de priorización con recursos limitados y justificación breve de criterio.',
    measures: 'Balance entre urgencia, impacto operativo y gestión de riesgos.',
    whyImportant:
      'Prepara a coordinadores y especialistas para decidir con calma bajo presión.',
    usefulProfiles: 'Coordinación de proyectos, Operaciones, RRHH, Calidad y Gerencias.',
    resultsGenerated:
      'Descripción de criterios empleados y oportunidades de análisis sistémico.',
    talentDevelopment: 'Útil para talleres de priorización y análisis de impacto.',
    source: 'Original Infinity Talent.',
    limitations: 'Versión piloto; las decisiones reales dependen del contexto organizacional.',
  },
  {
    id: 'W04',
    name: 'Aptitud comercial',
    family: 'Competencias',
    level: 'Administrativo/Técnico',
    mode: 'Autónoma',
    duration: '12 min',
    durationMin: 12,
    status: 'Evaluación situacional',
    methodStatus: 'Evaluación situacional en versión piloto.',
    restricted: false,
    shortUtility:
      'Evalúa la capacidad de hacer preguntas consultivas, entender al cliente y acordar soluciones sin presión.',
    whatIs:
      'Escenarios de conversación comercial B2B y B2C centrados en necesidades del cliente.',
    measures: 'Indagación consultiva, manejo constructivo de objeciones y cierre ético.',
    whyImportant: 'Impulsa relaciones comerciales sostenibles basadas en valor real.',
    usefulProfiles: 'Ejecutivo comercial, Cuentas corporativas y Gerente comercial.',
    resultsGenerated: 'Perfil descriptivo de enfoque consultivo y manejo de objeciones.',
    talentDevelopment: 'Guía programas de venta consultiva y escucha comercial.',
    source: 'Original Infinity Talent.',
    limitations: 'Versión piloto; no sustituye simulaciones de negociación en vivo.',
  },
  {
    id: 'W05',
    name: 'Simulación práctica / Muestra de trabajo',
    family: 'Competencias',
    level: 'Administrativo/Técnico',
    mode: 'IA autorizada',
    duration: '15 min',
    durationMin: 15,
    status: 'Evaluación situacional',
    methodStatus: 'Evaluación situacional basada en muestra breve de trabajo con modalidad IA autorizada.',
    restricted: false,
    shortUtility:
      'Ejercicios breves de tareas reales (ej. redactar un correo difícil, priorizar tickets o revisar un cuadro de datos).',
    whatIs:
      'Muestra práctica acotada que replica entregables habituales del puesto con rúbrica observable de calidad.',
    measures:
      'Claridad de redacción, criterio de priorización operativa, verificación de datos y transparencia si se apoya en IA.',
    whyImportant:
      'Las muestras de trabajo acercan la evaluación a tareas reales y ofrecen evidencia concreta para el líder de área.',
    usefulProfiles:
      'Auxiliar administrativo, Soporte técnico, Servicio al cliente, Analista de datos y Coordinación operativa.',
    resultsGenerated:
      'Rúbrica descriptiva del entregable con fortalezas visibles y aspectos concretos para retroalimentación.',
    talentDevelopment:
      'Permite diseñar prácticas de inducción realistas y estándares claros de calidad desde la primera semana.',
    source: 'Original Infinity Talent (diseño de muestras de trabajo aplicadas).',
    limitations:
      'Versión piloto con modalidad IA autorizada; requiere revisión humana de la rúbrica y contexto del puesto.',
  },
  {
    id: 'F01',
    name: 'Adaptabilidad y aprendizaje',
    family: 'Future Skills',
    level: 'Gerencial',
    mode: 'Autónoma',
    duration: '10 min',
    durationMin: 10,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento prospectivo en versión piloto (Infinity Future 2035–2040).',
    restricted: false,
    shortUtility:
      'Explora la disposición para desaprender hábitos antiguos y adoptar nuevas herramientas con agilidad.',
    whatIs:
      'Simulaciones de transición operativa ante cambios de procesos o herramientas digitales.',
    measures: 'Apertura al cambio, curiosidad práctica y organización de aprendizaje propio.',
    whyImportant:
      'Es una de las capacidades más relevantes para navegar la transformación laboral 2035–2040.',
    usefulProfiles: 'Todos los niveles, especialmente Supervisión, Proyectos y Gerencia.',
    resultsGenerated:
      'Indicadores de disposición al aprendizaje y pasos sugeridos de adaptación.',
    talentDevelopment: 'Acompaña procesos de transformación digital y reskilling continuo.',
    source: 'Original Infinity Future (marco prospectivo).',
    limitations: 'Marco prospectivo formativo; no es una predicción científica validada.',
  },
  {
    id: 'F02',
    name: 'Competencia digital e IA',
    family: 'Future Skills',
    level: 'Administrativo/Técnico',
    mode: 'IA autorizada',
    duration: '15 min',
    durationMin: 15,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento prospectivo en versión piloto con modalidad IA autorizada.',
    restricted: false,
    shortUtility:
      'Mide el criterio práctico para usar inteligencia artificial con transparencia, verificar datos y detectar errores.',
    whatIs:
      'Tareas prácticas donde la persona revisa borradores asistidos por IA y formula instrucciones claras.',
    measures: 'Verificación de evidencia, detección de sesgos/errores y criterio ético digital.',
    whyImportant:
      'Garantiza que los equipos usen herramientas de IA de forma responsable y crítica.',
    usefulProfiles: 'Auxiliar administrativo, Analista de datos, RRHH, Proyectos y Tecnología.',
    resultsGenerated: 'Observaciones sobre rigor de verificación y uso transparente de IA.',
    talentDevelopment: 'Base para capacitación en alfabetización en IA y ética de datos.',
    source: 'Original Infinity Future (marco prospectivo).',
    limitations: 'Versión piloto; refleja criterio actual frente a herramientas cambiantes.',
  },
  {
    id: 'F03',
    name: 'Trabajo híbrido y autogestión',
    family: 'Future Skills',
    level: 'Administrativo/Técnico',
    mode: 'Autónoma',
    duration: '12 min',
    durationMin: 12,
    status: 'Evaluación de desarrollo en versión piloto',
    methodStatus: 'Instrumento situacional (SJT) en versión formativa para entornos híbridos.',
    restricted: false,
    shortUtility:
      'Evalúa autonomía operativa, comunicación asíncrona efectiva y gestión del tiempo entre presencialidad y trabajo remoto.',
    whatIs: '8 escenarios situacionales (SJT) sobre autonomía, comunicación asíncrona y bloques de foco.',
    measures: 'Autonomía, claridad asíncrona y gestión del tiempo en modalidad híbrida.',
    whyImportant:
      'Clave para sostener productividad, coordinación y bienestar en equipos distribuidos.',
    usefulProfiles: 'Analista, Coordinador de proyectos, Soporte, RRHH y Tecnología.',
    resultsGenerated: 'Lectura descriptiva en escala 1.0–5.0 y recomendaciones de autogestión.',
    talentDevelopment: 'Base para acuerdos de trabajo híbrido y comunicación asíncrona.',
    source: 'Original Infinity Future (marco prospectivo).',
    limitations: 'Evaluación formativa; complementa la conversación de expectativas del rol.',
  },
];

export const FUTURE_SKILLS_2035 = [
  {
    num: 1,
    title: 'Pensamiento crítico',
    text: 'Escenario 2035: auditar supuestos en entornos automatizados. Acción: revisión de casos con evidencia.',
  },
  {
    num: 2,
    title: 'Uso responsable de IA',
    text: 'Escenario 2035: distinguir tarea autónoma vs. asistida. Acción: verificar fuentes y sesgos.',
  },
  {
    num: 3,
    title: 'Adaptabilidad',
    text: 'Escenario 2038: rediseño frecuente de procesos. Acción: simulaciones de cambio operativo.',
  },
  {
    num: 4,
    title: 'Aprendizaje continuo',
    text: 'Escenario 2040: adopción ágil de herramientas nuevas. Acción: microprácticas guiadas.',
  },
  {
    num: 5,
    title: 'Creatividad aplicada',
    text: 'Escenario 2038: formular soluciones originales ante restricciones. Acción: talleres de diseño.',
  },
  {
    num: 6,
    title: 'Colaboración e influencia humana',
    text: 'Escenario 2040: coordinación híbrida intergeneracional e influencia empática. Acción: retroalimentación estructurada.',
  },
  {
    num: 7,
    title: 'Ética digital',
    text: 'Escenario 2035: resguardo de privacidad y datos. Acción: protocolos de minimización.',
  },
  {
    num: 8,
    title: 'Criterio basado en datos',
    text: 'Escenario 2038: interpretar indicadores con límites claros. Acción: lectura crítica de gráficos.',
  },
  {
    num: 9,
    title: 'Gestión ambiental y sostenibilidad',
    text: 'Escenario 2035–2040: eficiencia energética, clasificación de residuos y reducción de impacto operativo. Acción: protocolos de ahorro y criterio verde.',
  },
  {
    num: 10,
    title: 'Ciberseguridad e higiene digital',
    text: 'Escenario 2035–2040: protección de cuentas, detección de phishing y resguardo seguro de datos. Acción: simulacros de phishing y doble autenticación.',
  },
];

export const INITIAL_PROFILES: JobProfile[] = [
  {
    id: 1,
    name: 'Operario de producción',
    category: 'Operativos y servicios',
    desc: 'Ejecuta procesos de manufactura y ensamble siguiendo estándares de seguridad, inocuidad y calidad continua.',
    academicProfile:
      'Noveno año aprobado o educación media completa; técnico básico INA en manufactura o manipulación (deseable según planta).',
    experienceRef: '0 a 2 años en líneas de producción, empaque o ensamble industrial.',
    functions: [
      'Operar maquinaria y estaciones de ensamble bajo protocolo de seguridad ocupacional.',
      'Verificar tolerancias físicas, etiquetado y lotes al inicio y cierre de cada corrida.',
      'Reportar oportunamente desviaciones de calidad, paros o anomalías mecánicas al supervisor.',
      'Mantener orden, limpieza 5S y segregación de materiales en la línea de producción.',
      'Completar hojas de registro de producción, mermas y trazabilidad por turno.',
      'Coordinar el relevo de turno comunicando incidencias abiertas y metas pendientes.',
    ],
    essentialSkills: [
      'Seguimiento riguroso de instrucciones y normas de seguridad (OIT / O*NET)',
      'Atención sostenida al detalle en tareas repetitivas',
      'Coordinación colaborativa entre turnos',
      'Constancia y autocontrol operativo',
    ],
    competencies: ['Atención al detalle', 'Seguridad operativa', 'Trabajo en equipo', 'Constancia'],
    future: [
      'Monitoreo de sensores IoT y alertas de línea',
      'Gestión ambiental y sostenibilidad: ahorro energético y clasificación de residuos en planta',
      'Registro digital de trazabilidad en piso',
    ],
    modules: ['C02', 'C05', 'P01'],
    goal: [4.2, 4.0, 3.8, 4.0],
    demo: [3.9, 4.1, 3.5, 3.8],
  },
  {
    id: 2,
    name: 'Logística y distribución',
    category: 'Operativos y servicios',
    desc: 'Coordina recepción, inventario, alistamiento y despacho oportuno de mercancía en rutas locales y regionales.',
    academicProfile:
      'Educación media completa; Técnico INA o diplomado en Logística, Almacenamiento o Cadena de Suministro (deseable).',
    experienceRef: '1 a 3 años en centros de distribución, despacho o coordinación de entregas.',
    functions: [
      'Recibir mercancía verificando facturas, órdenes de compra y estado físico de bultos.',
      'Alistar pedidos por ruta respetando prioridades, cadena de frío o fragilidad.',
      'Registrar movimientos de entrada, salida y devoluciones en el sistema de inventario.',
      'Coordinar ventanas de carga y descarga con transportistas internos y externos.',
      'Confirmar documentación de despacho, guías de remisión y comprobantes de entrega.',
      'Participar en conteos cíclicos y resolución temprana de faltantes o averías.',
    ],
    essentialSkills: [
      'Organización espacial y secuenciación de tareas (OIT / O*NET)',
      'Precisión documental y verificación de códigos',
      'Gestión del tiempo y cumplimiento de ventanas de entrega',
      'Resolución ágil ante imprevistos de ruta',
    ],
    competencies: ['Organización espacial', 'Precisión documental', 'Puntualidad', 'Resolución ágil'],
    future: [
      'Trazabilidad digital con códigos QR y RFID',
      'Optimización dinámica de rutas asistida por IA',
      'Gestión ambiental y sostenibilidad: logística inversa y empaque de bajo impacto',
    ],
    modules: ['C02', 'C03', 'P01'],
    goal: [4.0, 4.3, 3.9, 3.7],
    demo: [3.8, 4.0, 4.0, 3.5],
  },
  {
    id: 3,
    name: 'Servicio al cliente',
    category: 'Operativos y servicios',
    desc: 'Atiende consultas, incidencias y solicitudes con empatía, claridad y seguimiento en canales presenciales y digitales.',
    academicProfile:
      'Educación media completa; curso técnico INA en Servicio al Cliente o estudiante universitario. Inglés B1/B2 deseable según cartera.',
    experienceRef: '1 a 2 años en atención multicanal (teléfono, chat, correo o mostrador).',
    functions: [
      'Escuchar activamente requerimientos, dudas y reclamos buscando solución en primer contacto.',
      'Documentar cada interacción, acuerdos y plazos en el sistema CRM o mesa de ayuda.',
      'Explicar políticas, garantías y pasos de trámite en lenguaje sencillo y respetuoso.',
      'Escalar incidentes técnicos o complejos a áreas internas con contexto completo.',
      'Dar seguimiento proactivo a casos abiertos hasta confirmar satisfacción del cliente.',
      'Identificar preguntas frecuentes para proponer mejoras en guías y respuestas.',
    ],
    essentialSkills: [
      'Empatía comunicativa y escucha activa (OIT / O*NET)',
      'Regulación emocional ante usuarios molestos',
      'Comprensión lectora y redacción clara sin tecnicismos',
      'Orientación resolutiva y cumplimiento de acuerdos',
    ],
    competencies: ['Escucha activa', 'Comunicación clara', 'Regulación emocional', 'Orientación a solución'],
    future: [
      'Atención multicanal asistida por copilotos de IA',
      'Alfabetización en datos de experiencia de cliente',
      'Protección ética de datos personales en contacto',
    ],
    modules: ['W02', 'P04', 'P03', 'C04'],
    goal: [4.5, 4.4, 4.0, 3.8],
    demo: [4.2, 4.1, 3.9, 4.0],
  },
  {
    id: 4,
    name: 'Vendedor de tienda y cajero',
    category: 'Operativos y servicios',
    desc: 'Asesora a clientes en punto de venta, impulsa la experiencia de compra y gestiona cobros y arqueos con exactitud.',
    academicProfile:
      'Educación media completa; curso técnico INA en Ventas, Caja Bancaria/Comercial o Servicio al Cliente (deseable).',
    experienceRef: '6 meses a 2 años en comercio detallista, caja registradora y POS.',
    functions: [
      'Recibir y asesorar a cada visitante según necesidades reales, presupuesto y disponibilidad.',
      'Procesar cobros en efectivo, datáfono, SINPE Móvil y facturación electrónica sin errores.',
      'Realizar aperturas, cortes parciales y arqueos diarios de caja con respaldo documental.',
      'Reponer exhibiciones, verificar precios vigentes y cuidar la presentación del piso de venta.',
      'Gestionar cambios, devoluciones y garantías siguiendo la política comercial.',
      'Apoyar conteos preventivos de inventario y reportar quiebres de stock.',
    ],
    essentialSkills: [
      'Trato cordial y orientación al cliente (OIT / O*NET)',
      'Cálculo práctico ágil y manejo responsable de efectivo',
      'Apego a procedimientos e integridad operativa',
      'Iniciativa comercial respetuosa',
    ],
    competencies: ['Trato cordial', 'Cálculo ágil', 'Honestidad operativa', 'Iniciativa'],
    future: [
      'Cobro omnicanal y billeteras digitales',
      'Comercio conversacional y catálogo asistido',
      'Lectura básica de rotación por categoría',
    ],
    modules: ['W02', 'C03', 'C02'],
    goal: [4.2, 4.1, 4.3, 3.6],
    demo: [4.0, 3.8, 4.2, 3.7],
  },
  {
    id: 5,
    name: 'Técnico de mantenimiento',
    category: 'Operativos y servicios',
    desc: 'Diagnostica y ejecuta mantenimiento preventivo y correctivo en equipos industriales, sistemas eléctricos e instalaciones.',
    academicProfile:
      'Técnico medio (Colegio Técnico Profesional) o Técnico INA en Electromecánica, Electricidad Industrial, Refrigeración o Mecánica.',
    experienceRef: '2 a 4 años en mantenimiento preventivo/correctivo industrial o edilicio.',
    functions: [
      'Diagnosticar fallas eléctricas, mecánicas, neumáticas o hidráulicas siguiendo diagramas técnicos.',
      'Ejecutar rutinas de mantenimiento preventivo según cronograma y listas de chequeo.',
      'Aplicar bloqueos de seguridad (LOTO) y normas de trabajo seguro en altura o tensión.',
      'Documentar órdenes de trabajo, horas invertidas y repuestos en bitácora técnica o CMMS.',
      'Coordinar con proveedores especializados reparaciones mayores o calibraciones.',
      'Proponer ajustes preventivos para reducir paradas no planificadas de maquinaria.',
    ],
    essentialSkills: [
      'Diagnóstico lógico y resolución de fallas (OIT / O*NET)',
      'Precisión técnica e interpretación de planos y manuales',
      'Cultura estricta de seguridad industrial',
      'Autonomía responsable y trabajo colaborativo con planta',
    ],
    competencies: ['Diagnóstico lógico', 'Precisión técnica', 'Seguridad industrial', 'Autonomía'],
    future: [
      'Mantenimiento predictivo con análisis de vibración y sensores',
      'Lectura de tableros CMMS y gemelos digitales básicos',
      'Gestión ambiental y sostenibilidad: eficiencia energética en equipos electromecánicos',
    ],
    modules: ['C01', 'C02', 'W03'],
    goal: [4.4, 4.2, 4.0, 3.8],
    demo: [4.1, 4.3, 3.7, 3.9],
  },
  {
    id: 6,
    name: 'Auxiliar administrativo',
    category: 'Administrativos y profesionales',
    desc: 'Brinda soporte documental, facturación, conciliaciones y seguimiento operativo a distintas áreas de la organización.',
    academicProfile:
      'Técnico medio o INA en Administración/Contabilidad, o estudiante universitario en Administración de Empresas. Dominio de Excel y ofimática.',
    experienceRef: '1 a 3 años en soporte administrativo, archivo digital y gestión documental.',
    functions: [
      'Organizar expedientes digitales, actas, contratos y correspondencia institucional.',
      'Emitir y verificar facturas electrónicas, recibos y órdenes de compra internas.',
      'Apoyar conciliaciones básicas de caja chica, viáticos y cuentas por pagar.',
      'Coordinar agendas, salas, mensajería y logística administrativa de reuniones.',
      'Dar seguimiento a vencimientos de permisos, pólizas y renovaciones de servicios.',
      'Preparar cuadros resumen y reportes periódicos en hojas de cálculo.',
    ],
    essentialSkills: [
      'Orden documental y gestión de prioridades (OIT / O*NET)',
      'Comprensión lectora de instrucciones y políticas',
      'Seguimiento disciplinado de pendientes y fechas límite',
      'Colaboración transversal con distintas jefaturas',
    ],
    competencies: ['Orden documental', 'Comprensión lectora', 'Seguimiento', 'Colaboración'],
    future: [
      'Automatización ligera de flujos administrativos sin código',
      'Gestión documental colaborativa en la nube',
      'Verificación crítica de borradores generados con IA',
    ],
    modules: ['C02', 'C04', 'C03', 'F02'],
    goal: [4.3, 4.1, 3.9, 4.0],
    demo: [4.0, 4.2, 3.8, 3.6],
  },
  {
    id: 7,
    name: 'Ejecutivo comercial',
    category: 'Administrativos y profesionales',
    desc: 'Desarrolla cartera de clientes, diagnostica necesidades, presenta propuestas de valor y cierra acuerdos sostenibles.',
    academicProfile:
      'Técnico superior o Bachillerato en Administración, Mercadeo o Ventas; licencia B1 al día (deseable en ventas de campo) e inglés intermedio según sector.',
    experienceRef: '2 a 4 años en ventas consultivas B2B o servicios comerciales.',
    functions: [
      'Prospectar y calificar oportunidades comerciales alineadas al perfil ideal de cliente.',
      'Realizar entrevistas de descubrimiento para comprender necesidades y presupuesto.',
      'Elaborar cotizaciones y propuestas de valor claras con alcances y tiempos reales.',
      'Gestionar objeciones con transparencia y negociar condiciones sostenibles.',
      'Registrar avances, etapas del embudo y proyecciones de cierre en CRM.',
      'Acompañar la entrega inicial y ejecutar seguimiento postventa para renovaciones.',
    ],
    essentialSkills: [
      'Indagación y negociación consultiva (OIT / O*NET)',
      'Escucha activa orientada a valor real',
      'Persistencia ética y autogestión de agenda',
      'Comunicación persuasiva y clara',
    ],
    competencies: ['Negociación consultiva', 'Escucha comercial', 'Persistencia ética', 'Planificación'],
    future: [
      'Prospección apoyada en analítica de cartera',
      'Venta híbrida digital y demostraciones remotas',
      'Uso ético de IA para preparación de propuestas',
    ],
    modules: ['W04', 'W02', 'P04'],
    goal: [4.5, 4.2, 4.0, 3.9],
    demo: [4.1, 4.0, 4.2, 3.7],
  },
  {
    id: 8,
    name: 'Ejecutivo de cuentas corporativas',
    category: 'Administrativos y profesionales',
    desc: 'Gestiona relaciones B2B de largo plazo, contratos marco, acuerdos de nivel de servicio y expansión estratégica de cuentas.',
    academicProfile:
      'Bachillerato o Licenciatura en Administración, Ingeniería Industrial, Negocios Internacionales o afín; inglés B2+ deseable para cuentas regionales.',
    experienceRef: '3 a 6 años en gestión de cuentas clave (KAM) o ventas corporativas B2B.',
    functions: [
      'Diseñar planes anuales de cuenta mapeando decisores técnicos, financieros y operativos.',
      'Negociar contratos marco, renovaciones plurianuales y acuerdos de nivel de servicio (SLA).',
      'Realizar revisiones trimestrales de valor (QBR) con métricas concretas de impacto.',
      'Articular equipos internos de entrega, soporte y facturación ante requerimientos complejos.',
      'Identificar oportunidades legítimas de expansión de servicios según evolución del cliente.',
      'Anticipar riesgos de fuga y construir planes preventivos de retención.',
    ],
    essentialSkills: [
      'Visión consultiva de negocio y relación a largo plazo (OIT / O*NET)',
      'Comunicación ejecutiva oral y escrita',
      'Negociación compleja con múltiples interlocutores',
      'Análisis financiero básico de rentabilidad por cuenta',
    ],
    competencies: ['Visión consultiva', 'Comunicación ejecutiva', 'Negociación compleja', 'Análisis de valor'],
    future: [
      'Ecosistemas B2B digitales y cocreación con clientes',
      'Analítica predictiva de salud y retención de cuenta',
      'Integración de soluciones asistidas por IA',
    ],
    modules: ['W04', 'W03', 'P04', 'F01'],
    goal: [4.6, 4.4, 4.3, 4.0],
    demo: [4.3, 4.2, 4.0, 4.1],
  },
  {
    id: 9,
    name: 'Analista financiero y contable',
    category: 'Administrativos y profesionales',
    desc: 'Elabora estados financieros, presupuestos, conciliaciones bancarias y análisis de rentabilidad, liquidez y cumplimiento fiscal.',
    academicProfile:
      'Bachillerato o Licenciatura en Contaduría Pública o Finanzas (incorporación al Colegio de Contadores Privados o Públicos de CR deseable); dominio de NIIF y normativa tributaria CR.',
    experienceRef: '2 a 5 años en contabilidad general, análisis financiero o auditoría.',
    functions: [
      'Preparar estados financieros mensuales, balanzas de comprobación y anexos bajo NIIF.',
      'Ejecutar conciliaciones bancarias, cuentas por cobrar, cuentas por pagar y activos fijos.',
      'Modelar presupuestos anuales, flujo de caja proyectado y variaciones reales vs. meta.',
      'Preparar declaraciones tributarias de Costa Rica (IVA, renta, retenciones) en plazo.',
      'Documentar respaldos contables para auditorías internas y externas.',
      'Presentar hallazgos de costos, márgenes y riesgos financieros a jefaturas.',
    ],
    essentialSkills: [
      'Rigor numérico y análisis de consistencia (OIT / O*NET)',
      'Pensamiento crítico ante desviaciones contables',
      'Ética profesional y manejo confidencial de información',
      'Atención minuciosa al detalle normativo',
    ],
    competencies: ['Rigor numérico', 'Análisis crítico', 'Confidencialidad', 'Atención al detalle'],
    future: [
      'Automatización de conciliaciones y cierres contables',
      'Analítica financiera asistida y escenarios dinámicos',
      'Ciberseguridad e higiene digital: protección de accesos bancarios y trazabilidad auditable',
    ],
    modules: ['C03', 'C01', 'C02', 'F02'],
    goal: [4.7, 4.5, 4.3, 4.1],
    demo: [4.5, 4.2, 4.4, 3.8],
  },
  {
    id: 10,
    name: 'Analista de datos',
    category: 'Administrativos y profesionales',
    desc: 'Transforma datos operativos y de negocio en tableros claros y hallazgos verificables para decisiones basadas en evidencia.',
    academicProfile:
      'Bachillerato en Estadística, Ingeniería Industrial, Ciencia de Datos, Sistemas o Economía; dominio de SQL, Excel avanzado y BI (Power BI / Looker); inglés B2 deseable.',
    experienceRef: '2 a 4 años en análisis de datos, inteligencia de negocios o reportería analítica.',
    functions: [
      'Extraer, limpiar, depurar y cruzar bases de datos provenientes de sistemas operativos.',
      'Validar calidad, integridad y consistencia de métricas antes de publicar reportes.',
      'Diseñar tableros descriptivos claros con definiciones y unidades explícitas.',
      'Analizar tendencias, estacionalidad y cuellos de botella respondiendo preguntas de negocio.',
      'Comunicar hallazgos, supuestos y limitaciones metodológicas a audiencias no técnicas.',
      'Documentar diccionarios de datos y consultas reproducibles para el equipo.',
    ],
    essentialSkills: [
      'Pensamiento analítico y razonamiento cuantitativo (OIT / O*NET)',
      'Síntesis visual y narrativa clara con datos',
      'Curiosidad rigurosa y verificación de fuentes',
      'Comunicación colaborativa con áreas usuarias',
    ],
    competencies: ['Pensamiento analítico', 'Síntesis visual', 'Rigor de datos', 'Alfabetización IA'],
    future: [
      'Gobierno responsable de datos y calidad para IA',
      'Analítica aumentada con copilotos y verificación de sesgos',
      'Ciberseguridad e higiene digital: privacidad por diseño y anonimización de registros',
    ],
    modules: ['C01', 'C03', 'F02', 'C04'],
    goal: [4.6, 4.5, 4.4, 4.2],
    demo: [4.4, 4.3, 4.5, 3.9],
  },
  {
    id: 11,
    name: 'Supervisor de personal',
    category: 'Supervisión y coordinación',
    desc: 'Acompaña equipos operativos o administrativos en turno, organiza cargas y fomenta un ambiente laboral claro y seguro.',
    academicProfile:
      'Técnico superior o Bachillerato en Administración, Ingeniería Industrial o área afín; formación en liderazgo de equipos y legislación laboral básica CR.',
    experienceRef: '2 a 4 años supervisando equipos de 8 a 30 personas.',
    functions: [
      'Organizar turnos, asignación de tareas y prioridades diarias con equilibrio de cargas.',
      'Realizar reuniones breves de inicio de turno aclarando metas, seguridad y novedades.',
      'Brindar retroalimentación formativa oportuna y acompañamiento cercano a nuevos ingresos.',
      'Resolver conflictos cotidianos y ausencias imprevistas con criterio equitativo.',
      'Monitorear indicadores de calidad, cumplimiento y seguridad ocupacional del turno.',
      'Documentar incidencias operativas, permisos y planes de mejora junto a RR. HH.',
    ],
    essentialSkills: [
      'Liderazgo cercano y escucha estructurada (OIT / O*NET)',
      'Toma de decisiones oportuna bajo presión operativa',
      'Comunicación asertiva y trato respetuoso',
      'Equidad y criterio consistente ante incidencias',
    ],
    competencies: ['Liderazgo cercano', 'Toma de decisiones', 'Comunicación asertiva', 'Criterio justo'],
    future: [
      'Liderazgo en esquemas híbridos e intergeneracionales',
      'Bienestar operativo y seguridad psicológica en equipo',
      'Uso de tableros de gestión en tiempo real',
    ],
    modules: ['W01', 'W03', 'P04', 'F01'],
    goal: [4.4, 4.2, 4.3, 3.9],
    demo: [4.1, 4.0, 4.1, 3.6],
  },
  {
    id: 12,
    name: 'Coordinador de Recursos Humanos',
    category: 'Supervisión y coordinación',
    desc: 'Articula procesos de atracción, onboarding, desarrollo, clima y evaluación ética del talento humano.',
    academicProfile:
      'Bachillerato o Licenciatura en Recursos Humanos, Psicología o Administración; conocimiento del Código de Trabajo de Costa Rica y principios de la Ley N.° 8968.',
    experienceRef: '3 a 5 años en gestión generalista de talento humano y desarrollo organizacional.',
    functions: [
      'Configurar perfiles de puesto, baterías formativas y rutas de inducción estructuradas.',
      'Acompañar a jefaturas en entrevistas estructuradas y sesiones de retroalimentación.',
      'Coordinar planes anuales de capacitación, cierre de brechas y seguimiento formativo.',
      'Velar por la confidencialidad de expedientes y consentimiento informado de participantes.',
      'Atender consultas laborales cotidianas, clima organizacional y programas de bienestar.',
      'Elaborar reportes descriptivos de rotación, formación y cobertura de vacantes.',
    ],
    essentialSkills: [
      'Empatía estructurada y criterio ético (OIT / O*NET)',
      'Comunicación clara e influencia constructiva',
      'Organización de procesos con múltiples actores',
      'Manejo confidencial y libre de sesgos',
    ],
    competencies: ['Empatía estructurada', 'Comunicación clara', 'Criterio ético', 'Organización'],
    future: [
      'People Analytics descriptivo y responsable',
      'Diseño de rutas de reskilling y aprendizaje continuo',
      'Gobernanza ética de herramientas de IA en RR. HH.',
    ],
    modules: ['P02', 'P04', 'W03', 'F02'],
    goal: [4.5, 4.4, 4.2, 4.1],
    demo: [4.3, 4.2, 4.0, 4.0],
  },
  {
    id: 13,
    name: 'Coordinador de operaciones',
    category: 'Supervisión y coordinación',
    desc: 'Integra logística, producción y servicio para asegurar continuidad operativa, niveles de entrega y mejora continua.',
    academicProfile:
      'Bachillerato o Licenciatura en Ingeniería Industrial, Administración de Operaciones o Logística; formación en Lean / mejora continua deseable.',
    experienceRef: '3 a 5 años coordinando procesos operativos transversales.',
    functions: [
      'Balancear capacidad operativa, turnos y recursos entre áreas interdependientes.',
      'Monitorear cuellos de botella, tiempos de ciclo y cumplimiento de niveles de servicio.',
      'Coordinar abastecimiento interno para evitar paros por falta de insumos o materiales.',
      'Liderar sesiones semanales de análisis causa-raíz y planes de acción correctiva.',
      'Estandarizar procedimientos operativos y capacitar supervisores en mejoras.',
      'Reportar desempeño operativo, riesgos de capacidad y propuestas de eficiencia.',
    ],
    essentialSkills: [
      'Pensamiento sistémico y visión de proceso extremo a extremo (OIT / O*NET)',
      'Priorización ágil ante restricciones de recursos',
      'Coordinación transversal sin fricción',
      'Resiliencia y calma ante contingencias',
    ],
    competencies: ['Pensamiento sistémico', 'Priorización', 'Coordinación', 'Resiliencia'],
    future: [
      'Operaciones conectadas con telemetría de proceso',
      'Simulación de escenarios de demanda y capacidad',
      'Automatización colaborativa centrada en personas',
    ],
    modules: ['W01', 'W03', 'C03', 'F01'],
    goal: [4.5, 4.3, 4.2, 4.0],
    demo: [4.2, 4.1, 4.0, 3.8],
  },
  {
    id: 14,
    name: 'Calidad y cumplimiento',
    category: 'Supervisión y coordinación',
    desc: 'Supervisa sistemas de gestión de calidad, auditorías internas, trazabilidad documental y apego a normativas vigentes.',
    academicProfile:
      'Bachillerato o Licenciatura en Ingeniería Industrial, Gestión de Calidad, Química o afín; certificación de auditor interno ISO 9001 / ISO 13485 / BPM deseable.',
    experienceRef: '2 a 5 años en aseguramiento de calidad, auditoría o cumplimiento regulatorio.',
    functions: [
      'Planificar y ejecutar auditorías internas con listas de verificación trazables.',
      'Documentar no conformidades, análisis de causa raíz y planes CAPA con plazos.',
      'Revisar y aprobar actualizaciones de procedimientos operativos estándar (SOP).',
      'Verificar calibración de instrumentos, control documental y registros de lote.',
      'Capacitar a los equipos en cultura de calidad, inocuidad y buenas prácticas.',
      'Acompañar inspecciones externas y cierres de hallazgos regulatorios.',
    ],
    essentialSkills: [
      'Rigor metodológico y objetividad basada en evidencia (OIT / O*NET)',
      'Atención exhaustiva al detalle documental',
      'Comunicación firme, respetuosa y constructiva',
      'Pensamiento analítico para prevención de riesgos',
    ],
    competencies: ['Rigor metodológico', 'Objetividad', 'Atención al detalle', 'Comunicación firme'],
    future: [
      'Cumplimiento en gobierno de datos y privacidad digital',
      'Auditoría trazable apoyada en analítica de anomalías',
      'Estándares internacionales de uso transparente de IA',
    ],
    modules: ['C02', 'C01', 'W03', 'P01'],
    goal: [4.6, 4.5, 4.2, 4.0],
    demo: [4.4, 4.3, 4.1, 3.9],
  },
  {
    id: 15,
    name: 'Coordinador de proyectos',
    category: 'Supervisión y coordinación',
    desc: 'Planifica alcances, hitos, dependencias, riesgos y comunicación efectiva entre equipos multidisciplinarios.',
    academicProfile:
      'Bachillerato o Licenciatura en Ingeniería, Administración o afín; formación en gestión de proyectos (PMI, Scrum o metodologías híbridas) e inglés B2 deseable.',
    experienceRef: '2 a 5 años liderando proyectos internos, tecnológicos o de transformación.',
    functions: [
      'Definir alcances, entregables, cronogramas y matriz de responsables con cada área.',
      'Facilitar reuniones breves de seguimiento eliminando bloqueos y dependencias.',
      'Gestionar matriz de riesgos, control de cambios y comunicación con patrocinadores.',
      'Controlar avance presupuestario, horas invertidas y cumplimiento de hitos clave.',
      'Documentar minutas, acuerdos verificables y lecciones aprendidas al cierre.',
      'Alinear expectativas entre equipos técnicos, operativos y usuarios finales.',
    ],
    essentialSkills: [
      'Planificación estructurada y adaptabilidad (OIT / O*NET)',
      'Facilitación de equipos multidisciplinarios',
      'Gestión preventiva de riesgos y alcances',
      'Comunicación ejecutiva clara y transparente',
    ],
    competencies: ['Planificación ágil', 'Facilitación', 'Gestión de riesgos', 'Comunicación'],
    future: [
      'Gestión de proyectos híbrida asistida por IA',
      'Coordinación asíncrona en equipos distribuidos',
      'Adopción de cambios centrada en usuarios',
    ],
    modules: ['W03', 'P04', 'F01', 'F02'],
    goal: [4.5, 4.3, 4.2, 4.1],
    demo: [4.2, 4.1, 4.3, 3.9],
  },
  {
    id: 16,
    name: 'Gerente de operaciones',
    category: 'Gerencia y especialistas estratégicos',
    desc: 'Define la estrategia operativa, capacidad instalada, presupuesto y estándares de productividad sostenible.',
    academicProfile:
      'Licenciatura o Maestría (MBA / Ingeniería Industrial / Administración de Operaciones); inglés B2/C1 deseable en entornos multinacionales o exportación.',
    experienceRef: '5 a 8 años en liderazgo operativo, gestión de presupuesto y dirección de coordinadores.',
    functions: [
      'Alinear la estrategia de operaciones con metas de servicio, calidad y sostenibilidad.',
      'Formular y controlar presupuestos operativos, costos unitarios e inversiones de capital.',
      'Dirigir y desarrollar coordinadores y supervisores fortaleciendo autonomía responsable.',
      'Diseñar planes de continuidad operativa y resiliencia ante disrupciones de suministro.',
      'Impulsar programas de mejora continua, seguridad ocupacional y transformación digital.',
      'Rendir cuentas a la dirección general con indicadores claros y decisiones sustentadas.',
    ],
    essentialSkills: [
      'Visión estratégica y sistémica del negocio (OIT / O*NET)',
      'Toma de decisiones complejas bajo incertidumbre',
      'Liderazgo de líderes y desarrollo de talento',
      'Criterio financiero y gestión de recursos',
    ],
    competencies: ['Visión estratégica', 'Decisión compleja', 'Liderazgo de líderes', 'Criterio financiero'],
    future: [
      'Cadenas de suministro resilientes y trazables',
      'Automatización industrial centrada en las personas',
      'Descarbonización y eficiencia operativa sostenible',
    ],
    modules: ['W01', 'W03', 'C03', 'F01'],
    goal: [4.7, 4.5, 4.4, 4.2],
    demo: [4.4, 4.3, 4.1, 4.0],
  },
  {
    id: 17,
    name: 'Gerente general',
    category: 'Gerencia y especialistas estratégicos',
    desc: 'Conduce la dirección integral de la organización, cultura, gobierno corporativo, sostenibilidad y resultados de largo plazo.',
    academicProfile:
      'Licenciatura y Maestría en Administración de Empresas (MBA) o área afín; formación en gobierno corporativo, estrategia e inglés ejecutivo deseable.',
    experienceRef: '7+ años en dirección general o gerencias funcionales de alto impacto.',
    functions: [
      'Establecer el rumbo estratégico, prioridades anuales y propuesta de valor sostenible.',
      'Equilibrar resultados financieros, bienestar del talento y cumplimiento regulatorio.',
      'Dirigir el comité gerencial fomentando transparencia, rendición de cuentas y ética.',
      'Representar a la organización ante junta directiva, clientes clave, bancos y aliados.',
      'Aprobar inversiones estratégicas, alianzas y evolución del modelo operativo.',
      'Anticipar cambios regulatorios, tecnológicos y de mercado con planes adaptativos.',
    ],
    essentialSkills: [
      'Juicio estratégico y visión integral (OIT / O*NET)',
      'Liderazgo inspirador y ético',
      'Gestión de grupos de interés y negociación ejecutiva',
      'Adaptabilidad serena ante entornos cambiantes',
    ],
    competencies: ['Juicio estratégico', 'Liderazgo ético', 'Integridad', 'Adaptabilidad'],
    future: [
      'Gobernanza corporativa de inteligencia artificial y datos',
      'Estrategia empresarial regenerativa horizonte 2035',
      'Culturas organizacionales de aprendizaje continuo',
    ],
    modules: ['W01', 'W03', 'W04', 'F01'],
    goal: [4.8, 4.6, 4.5, 4.4],
    demo: [4.5, 4.4, 4.3, 4.1],
  },
  {
    id: 18,
    name: 'Especialista en tecnología e innovación',
    category: 'Gerencia y especialistas estratégicos',
    desc: 'Evalúa, diseña e implementa soluciones digitales, arquitectura de software e IA aplicada con criterio ético y centrado en personas.',
    academicProfile:
      'Bachillerato o Licenciatura en Ingeniería en Sistemas, Computación o Innovación Tecnológica; inglés técnico avanzado (B2/C1).',
    experienceRef: '4 a 6 años en arquitectura digital, automatización o desarrollo de productos tecnológicos.',
    functions: [
      'Evaluar necesidades de negocio para prototipar soluciones digitales viables y seguras.',
      'Definir estándares de arquitectura, integración de APIs y calidad técnica.',
      'Analizar impacto operativo, privacidad de datos y usabilidad antes de escalar pilotos.',
      'Acompañar a equipos no técnicos en la adopción práctica de nuevas plataformas.',
      'Evaluar proveedores tecnológicos, costos de nube y sostenibilidad de herramientas.',
      'Documentar lineamientos de uso responsable, transparente y seguro de IA.',
    ],
    essentialSkills: [
      'Pensamiento abstracto y diseño de sistemas (OIT / O*NET)',
      'Aprendizaje autónomo continuo',
      'Criterio ético-técnico y evaluación de riesgos',
      'Traducción clara entre tecnología y negocio',
    ],
    competencies: ['Pensamiento abstracto', 'Aprendizaje continuo', 'Criterio ético', 'Colaboración'],
    future: [
      'Arquitectura supervisada de flujos y agentes de IA',
      'Ciberseguridad e higiene digital desde el diseño y protección de identidades',
      'Innovación tecnológica centrada en potencial humano',
    ],
    modules: ['F02', 'C01', 'F01', 'W03'],
    goal: [4.8, 4.6, 4.5, 4.3],
    demo: [4.6, 4.5, 4.2, 4.1],
  },
  {
    id: 19,
    name: 'Gerente de Recursos Humanos',
    category: 'Gerencia y especialistas estratégicos',
    desc: 'Lidera la estrategia integral de talento, cultura organizacional, desarrollo de capacidades y cumplimiento laboral.',
    academicProfile:
      'Licenciatura o Maestría en Recursos Humanos, Psicología Organizacional o Dirección de Empresas; dominio de legislación laboral CR y protección de datos.',
    experienceRef: '6+ años liderando áreas de talento humano, cultura y desarrollo organizacional.',
    functions: [
      'Diseñar la estrategia de talento y arquitectura de competencias alineada al negocio.',
      'Garantizar procesos de evaluación y desarrollo justos, transparentes y libres de sesgos.',
      'Asesorar a la gerencia general y líderes en cultura, clima y gestión del cambio.',
      'Supervisar cumplimiento laboral, relaciones laborales constructivas y salud ocupacional.',
      'Impulsar planes de sucesión, liderazgo interno y programas de reconversión laboral.',
      'Establecer políticas de privacidad y gobierno ético de datos de colaboradores.',
    ],
    essentialSkills: [
      'Visión equilibrada entre personas y negocio (OIT / O*NET)',
      'Ética organizacional y equidad demostrada',
      'Influencia ejecutiva y comunicación empática',
      'Mediación constructiva en decisiones sensibles',
    ],
    competencies: ['Visión humana', 'Ética laboral', 'Influencia ejecutiva', 'Mediación'],
    future: [
      'Reskilling estratégico de fuerza laboral 2035–2040',
      'Ética algorítmica y transparencia en RR. HH.',
      'Modelos flexibles de bienestar y talento híbrido',
    ],
    modules: ['W01', 'W03', 'P04', 'F01'],
    goal: [4.7, 4.6, 4.5, 4.3],
    demo: [4.5, 4.4, 4.3, 4.0],
  },
  {
    id: 20,
    name: 'Gerente comercial',
    category: 'Gerencia y especialistas estratégicos',
    desc: 'Dirige la estrategia de ingresos, posicionamiento competitivo, canales de venta y desarrollo del equipo comercial.',
    academicProfile:
      'Licenciatura o Maestría en Administración, Mercadeo o Dirección Comercial; inglés B2+ deseable para mercados regionales.',
    experienceRef: '5 a 8 años dirigiendo fuerzas de venta, presupuestos comerciales y cuentas B2B/B2C.',
    functions: [
      'Definir estrategia comercial, metas por segmento, territorios y estructura de precios.',
      'Formar y acompañar ejecutivos comerciales en venta consultiva y ética de cierre.',
      'Analizar indicadores de conversión, retención, margen y desempeño por canal.',
      'Participar en negociaciones estratégicas y alianzas de alto impacto con clientes clave.',
      'Coordinar con mercadeo y operaciones para cumplir la promesa de valor ofrecida.',
      'Ajustar la estrategia comercial ante cambios de demanda y tendencias del mercado.',
    ],
    essentialSkills: [
      'Estrategia comercial y lectura de mercado (OIT / O*NET)',
      'Liderazgo cercano y coaching de ventas',
      'Negociación de alto nivel basada en valor',
      'Orientación a datos y disciplina de pronóstico',
    ],
    competencies: ['Estrategia comercial', 'Liderazgo ventas', 'Negociación', 'Orientación a datos'],
    future: [
      'Inteligencia de mercado asistida por analítica',
      'Ecosistemas digitales de valor B2B/B2C',
      'Personalización ética del recorrido del cliente',
    ],
    modules: ['W04', 'W01', 'W03', 'F02'],
    goal: [4.7, 4.5, 4.4, 4.2],
    demo: [4.4, 4.2, 4.3, 3.9],
  },
  {
    id: 21,
    name: 'Personal de Limpieza / Miscelánea (Servicios Generales)',
    category: 'Operativos y servicios',
    desc: 'Mantiene condiciones óptimas de higiene, desinfección, orden y seguridad en oficinas, plantas y áreas comunes.',
    academicProfile:
      'Primaria completa o noveno año aprobado (educación media deseable); curso de manipulación segura de productos químicos e higiene ocupacional (INA u homólogo, deseable).',
    experienceRef: '0 a 2 años en servicios generales, limpieza institucional, hotelería o áreas administrativas.',
    functions: [
      'Ejecutar rutinas diarias y periódicas de limpieza y desinfección en oficinas, sanitarios y áreas comunes.',
      'Manipular y dosificar de forma segura productos químicos siguiendo etiquetas y hojas de seguridad (MSDS).',
      'Controlar y reponer insumos de higiene (jabón, papel, alcohol en gel y suministros básicos) evitando faltantes.',
      'Clasificar residuos ordinarios, valorizables y reciclaje conforme a protocolos ambientales internos.',
      'Reportar oportunamente averías menores, fugas de agua, fallas eléctricas o riesgos de seguridad.',
      'Brindar apoyo operativo básico en montaje de salas, cafetería institucional y orden general de instalaciones.',
    ],
    essentialSkills: [
      'Atención al detalle y estándares consistentes de higiene (OIT / O*NET)',
      'Cumplimiento estricto de normas de seguridad y rotulación',
      'Responsabilidad, discreción y cuidado de bienes institucionales',
      'Colaboración respetuosa y disposición de servicio',
    ],
    competencies: ['Atención al detalle', 'Seguridad química', 'Responsabilidad', 'Colaboración'],
    future: [
      'Gestión ambiental y sostenibilidad: limpieza verde, clasificación de residuos y uso eficiente de agua/químicos',
      'Reporte digital simple de insumos y averías desde móvil',
      'Bioseguridad e higiene ocupacional preventiva',
    ],
    modules: ['C05', 'C04', 'P03', 'P04'],
    goal: [4.4, 4.2, 4.3, 4.0],
    demo: [4.2, 4.0, 4.1, 3.9],
  },
  {
    id: 22,
    name: 'Técnico de dispositivos médicos / Manufactura avanzada',
    category: 'Operativos y servicios',
    desc: 'Opera procesos de alta precisión en cuarto limpio bajo normativa internacional de dispositivos médicos y trazabilidad estricta.',
    academicProfile:
      'Técnico medio (CTP) o Técnico INA en Manufactura de Dispositivos Médicos, Control de Calidad o Electromecánica; formación en BPM / ISO 13485 e inglés técnico básico (A2/B1) deseable.',
    experienceRef: '1 a 3 años en zona franca, manufactura médica, cuarto limpio o inspección de calidad.',
    functions: [
      'Ensamblar, inspeccionar y empacar dispositivos médicos en cuarto limpio siguiendo SOP vigentes.',
      'Cumplir rigurosamente protocolos de vestimenta aséptica, limpieza controlada y Buenas Prácticas de Manufactura (BPM).',
      'Ejecutar verificaciones dimensionales y pruebas funcionales con instrumentos calibrados.',
      'Registrar datos de lote (DHR) con exactitud documental bajo principios de integridad de datos (ALCOA+).',
      'Identificar, segregar y escalar de inmediato material no conforme o anomalías de proceso.',
      'Participar en arranques de línea, validaciones técnicas y entrenamientos continuos de calidad.',
    ],
    essentialSkills: [
      'Precisión minuciosa y disciplina procedimental (OIT / O*NET)',
      'Razonamiento lógico en control de variables y secuencias',
      'Comprensión estricta de documentación técnica y normas ISO',
      'Adaptabilidad ante cambios de ingeniería y mejora continua',
    ],
    competencies: ['Precisión técnica', 'Control lógico', 'Lectura SOP', 'Adaptabilidad'],
    future: [
      'Manufactura 4.0 y trazabilidad electrónica sin papel (eDHR)',
      'Gestión ambiental y sostenibilidad: control de mermas y manejo responsable de insumos en cuarto limpio',
      'Aprendizaje ágil en nuevas líneas de tecnología médica',
    ],
    modules: ['C05', 'C02', 'C04', 'F01'],
    goal: [4.6, 4.3, 4.4, 4.1],
    demo: [4.4, 4.1, 4.2, 3.9],
  },
  {
    id: 23,
    name: 'Especialista de Nómina / Planillas (CR)',
    category: 'Administrativos y profesionales',
    desc: 'Calcula, audita y procesa planillas, cargas sociales, liquidaciones y reportes regulatorios conforme a la legislación laboral costarricense.',
    academicProfile:
      'Técnico superior, Diplomado o Bachillerato en Contabilidad, Recursos Humanos o Administración; dominio actualizado de normativa CR (CCSS, INS, Ministerio de Trabajo y Hacienda).',
    experienceRef: '2 a 5 años procesando planillas en Costa Rica (sistemas de nómina y SICERE/INS).',
    functions: [
      'Calcular y auditar planillas quincenales o mensuales incluyendo horas extra, incapacidades, vacaciones y deducciones.',
      'Presentar y conciliar mensualmente planillas ante CCSS (SICERE), pólizas de riesgos del trabajo (INS) y retenciones de renta.',
      'Elaborar cálculos precisos de aguinaldo, liquidaciones laborales, preaviso y cesantía según Código de Trabajo.',
      'Verificar novedades de ingresos, salidas, embargos y cambios salariales con doble control.',
      'Atender consultas confidenciales de colaboradores sobre comprobantes de pago y deducciones.',
      'Resguardar expedientes de planilla cumpliendo confidencialidad y principios de protección de datos.',
    ],
    essentialSkills: [
      'Exactitud numérica y verificación sin errores (OIT / O*NET)',
      'Atención minuciosa al detalle legal y calendarios regulatorios',
      'Ética, discreción y confidencialidad absoluta',
      'Organización rigurosa bajo fechas límite inamovibles',
    ],
    competencies: ['Rigor numérico', 'Atención al detalle', 'Ética y sigilo', 'Dominio digital'],
    future: [
      'Automatización auditable de validaciones de nómina',
      'Analítica descriptiva de costos laborales y ausentismo',
      'Ciberseguridad e higiene digital: resguardo de planillas, detección de phishing y doble autenticación',
    ],
    modules: ['C03', 'C05', 'P03', 'F02'],
    goal: [4.7, 4.7, 4.6, 4.1],
    demo: [4.5, 4.6, 4.5, 3.9],
  },
  {
    id: 24,
    name: 'Analista de Reclutamiento y Selección',
    category: 'Administrativos y profesionales',
    desc: 'Conduce procesos estructurados de atracción, evaluación justa y acompañamiento a candidaturas y líderes contratantes.',
    academicProfile:
      'Bachillerato o Licenciatura en Psicología, Recursos Humanos o Administración; formación en entrevistas por competencias, evaluación ética y Ley N.° 8968. Inglés B2 deseable.',
    experienceRef: '1 a 4 años gestionando procesos de atracción y selección operativa, administrativa o técnica.',
    functions: [
      'Levantar perfiles de puesto claros junto a jefaturas definiendo funciones y competencias observables.',
      'Publicar vacantes transparentes y gestionar fuentes activas de atracción sin lenguaje excluyente.',
      'Realizar filtros curriculares consistentes y entrevistas estructuradas enfocadas en evidencia conductual.',
      'Configurar baterías formativas pertinentes al puesto y explicar condiciones claras a cada participante.',
      'Elaborar informes descriptivos de terna evitando etiquetas arbitrarias o sesgos no justificados.',
      'Dar retroalimentación respetuosa a candidaturas y mantener trazabilidad del proceso en ATS.',
    ],
    essentialSkills: [
      'Comprensión verbal y síntesis de información conductual (OIT / O*NET)',
      'Criterio objetivo y toma de decisiones libre de sesgos',
      'Colaboración cercana con líderes y trato digno a personas',
      'Organización simultánea de múltiples procesos',
    ],
    competencies: ['Entrevista clara', 'Criterio objetivo', 'Colaboración', 'Uso ético IA'],
    future: [
      'Búsqueda inteligente asistida con auditoría humana de sesgos',
      'Evaluación basada en competencias observables y potencial',
      'Experiencia transparente y protección de datos del candidato',
    ],
    modules: ['C04', 'W03', 'P04', 'F02'],
    goal: [4.5, 4.4, 4.5, 4.2],
    demo: [4.3, 4.2, 4.4, 4.0],
  },
  {
    id: 25,
    name: 'Agente Bilingüe de Centro de Servicios / Shared Services',
    category: 'Operativos y servicios',
    desc: 'Brinda soporte especializado y gestión operativa bilingüe a clientes o subsidiarias internacionales bajo estándares SLA.',
    academicProfile:
      'Educación media completa o estudiante universitario en Administración, Finanzas o Tecnología; inglés nivel B2+ / C1 (oral y escrito) y manejo ágil de CRM/ERP.',
    experienceRef: '1 a 3 años en centros de servicios compartidos (SSC), BPO o soporte internacional.',
    functions: [
      'Atender solicitudes, tickets y consultas en inglés y español por voz, correo o chat corporativo.',
      'Investigar y resolver incidencias operativas, de facturación o cuentas en sistemas ERP/CRM.',
      'Cumplir acuerdos de nivel de servicio (SLA), tiempos de respuesta y estándares de calidad.',
      'Documentar cada caso con trazabilidad clara para seguimiento entre equipos globales.',
      'Escalar excepciones a equipos de segundo nivel aportando evidencia ordenada y concisa.',
      'Colaborar en calibraciones de calidad y actualización de bases de conocimiento internas.',
    ],
    essentialSkills: [
      'Comunicación bilingüe clara y empática (OIT / O*NET)',
      'Comprensión rápida de políticas y documentación en dos idiomas',
      'Trabajo colaborativo en equipos multiculturales',
      'Manejo ágil de múltiples plataformas digitales',
    ],
    competencies: ['Servicio multicanal', 'Comprensión verbal', 'Colaboración', 'Agilidad digital'],
    future: [
      'Resolución asistida por copilotos bilingües y bases de conocimiento',
      'Ciberseguridad e higiene digital: verificación de identidad y prevención de phishing en soporte',
      'Comunicación intercultural en operación global remota',
    ],
    modules: ['W02', 'C04', 'P04', 'F02'],
    goal: [4.5, 4.4, 4.3, 4.2],
    demo: [4.3, 4.2, 4.1, 4.0],
  },
  {
    id: 26,
    name: 'Analista de Compras y Proveeduría',
    category: 'Administrativos y profesionales',
    desc: 'Gestiona cotizaciones, evaluación de proveedores, órdenes de compra y abastecimiento oportuno con transparencia y control de costos.',
    academicProfile:
      'Bachillerato en Administración de Empresas, Ingeniería Industrial o Cadena de Suministro; conocimiento de compras locales/importación (y SICOP si aplica en sector público).',
    experienceRef: '2 a 4 años en compras corporativas, proveeduría o abastecimiento.',
    functions: [
      'Recibir requisiciones internas verificando especificaciones técnicas, presupuestos y plazos.',
      'Solicitar y analizar cuadros comparativos de cotizaciones bajo criterios de calidad, precio y entrega.',
      'Emitir órdenes de compra y dar seguimiento puntual hasta la recepción conforme en bodega.',
      'Evaluar periódicamente el desempeño de proveedores (cumplimiento, garantías y servicio).',
      'Mantener expedientes auditables cumpliendo políticas de transparencia y conflicto de interés.',
      'Negociar mejores plazos de crédito, descuentos por volumen y acuerdos marco de suministro.',
    ],
    essentialSkills: [
      'Análisis numérico y comparativo de costos totales (OIT / O*NET)',
      'Criterio objetivo en toma de decisiones de compra',
      'Integridad, transparencia y apego a políticas internas',
      'Negociación colaborativa y seguimiento documental',
    ],
    competencies: ['Análisis costos', 'Criterio compra', 'Transparencia', 'Gestión digital'],
    future: [
      'Evaluación digital de riesgos en cadena de suministro',
      'Gestión ambiental y sostenibilidad: criterio verde en compras y trazabilidad de proveedores',
      'Análisis comparativo asistido por herramientas de IA',
    ],
    modules: ['C03', 'W03', 'P03', 'F02'],
    goal: [4.5, 4.4, 4.6, 4.1],
    demo: [4.2, 4.3, 4.5, 3.9],
  },
  {
    id: 27,
    name: 'Especialista en Ciberseguridad / Soporte TI',
    category: 'Gerencia y especialistas estratégicos',
    desc: 'Protege infraestructura, cuentas y datos organizacionales mientras resuelve incidentes técnicos y fortalece la continuidad operativa.',
    academicProfile:
      'Técnico superior o Bachillerato en Ingeniería en Sistemas, Redes o Ciberseguridad; inglés técnico B2 y certificaciones base (CompTIA Security+, ITIL, Azure/AWS) deseables.',
    experienceRef: '2 a 5 años en soporte técnico nivel 2/3, administración de redes o seguridad informática.',
    functions: [
      'Atender y resolver incidentes de hardware, software, accesos y conectividad con registro en mesa de ayuda.',
      'Monitorear alertas de seguridad, accesos anómalos, respaldos y actualizaciones críticas de parches.',
      'Administrar identidades, privilegios mínimos (RBAC) y autenticación multifactor (MFA).',
      'Ejecutar protocolos de respuesta temprana ante incidentes de phishing, malware o pérdida de equipos.',
      'Documentar arquitectura básica, inventario de activos tecnológicos y guías de soporte.',
      'Capacitar a colaboradores en buenas prácticas de higiene digital y resguardo de datos.',
    ],
    essentialSkills: [
      'Razonamiento lógico y diagnóstico estructurado (OIT / O*NET)',
      'Atención minuciosa al detalle en logs y configuraciones',
      'Toma de decisiones serena ante incidentes críticos',
      'Comunicación clara al explicar seguridad a usuarios no técnicos',
    ],
    competencies: ['Diagnóstico lógico', 'Precisión técnica', 'Respuesta crisis', 'Seguridad e IA'],
    future: [
      'Ciberseguridad e higiene digital: defensa frente a phishing e ingeniería social potenciada por IA',
      'Arquitectura Zero Trust, MFA y gobierno de identidades en nube',
      'Auditoría continua de privacidad y cumplimiento técnico',
    ],
    modules: ['C02', 'C05', 'W03', 'F02'],
    goal: [4.7, 4.6, 4.4, 4.5],
    demo: [4.5, 4.4, 4.2, 4.3],
  },
  {
    id: 28,
    name: 'Encargado de Bodega / Inventarios',
    category: 'Supervisión y coordinación',
    desc: 'Administra el almacenamiento seguro, exactitud de inventarios, trazabilidad FIFO/FEFO y coordinación del equipo de bodega.',
    academicProfile:
      'Educación media completa y Técnico INA o diplomado en Logística, Bodegaje o Control de Inventarios; manejo de WMS/Excel y capacitación en montacargas deseable.',
    experienceRef: '2 a 4 años supervisando inventarios, bodegas comerciales o centros de distribución.',
    functions: [
      'Controlar recepción, ubicación física y despacho de mercadería garantizando rotación FIFO/FEFO.',
      'Programar y ejecutar inventarios cíclicos y generales investigando diferencias de existencias.',
      'Supervisar el orden, señalización, capacidad de estanterías y seguridad ocupacional en bodega.',
      'Validar documentación de traslados, devoluciones, mermas y reportes diarios de stock.',
      'Coordinar prioridades de alistamiento con compras, ventas y transporte.',
      'Velar por la custodia íntegra de activos y materiales de alto valor.',
    ],
    essentialSkills: [
      'Cálculo práctico y conciliación de inventarios (OIT / O*NET)',
      'Atención al detalle en códigos, lotes y vencimientos',
      'Orden lógico en clasificación y flujos de espacio',
      'Integridad y responsabilidad sobre activos físicos',
    ],
    competencies: ['Control numérico', 'Exactitud stock', 'Orden lógico', 'Integridad'],
    future: [
      'Gestión de bodega en tiempo real con escáner móvil y WMS',
      'Pronóstico asistido de reposición y puntos de reorden',
      'Gestión ambiental y sostenibilidad: reducción de mermas, reciclaje de empaques y ahorro energético',
    ],
    modules: ['C03', 'C05', 'C02', 'P03'],
    goal: [4.4, 4.6, 4.3, 4.5],
    demo: [4.2, 4.4, 4.1, 4.4],
  },
  {
    id: 29,
    name: 'Recepcionista / Asistente de Dirección',
    category: 'Administrativos y profesionales',
    desc: 'Coordina la atención institucional de visitantes, agenda ejecutiva, comunicaciones y apoyo organizativo con alta discreción.',
    academicProfile:
      'Técnico en Secretariado Ejecutivo, Asistencia Administrativa o estudiante universitario en Administración; manejo avanzado de ofimática e inglés intermedio (B1/B2) deseable.',
    experienceRef: '1 a 4 años en recepción corporativa o asistencia a gerencia/dirección.',
    functions: [
      'Recibir y orientar con cordialidad a visitantes, clientes y proveedores manteniendo control de acceso.',
      'Administrar agendas ejecutivas, coordinación de reuniones, viajes y reserva de salas.',
      'Redactar, revisar y distribuir comunicados internos, minutas y correspondencia oficial.',
      'Gestionar central telefónica, mensajería, paquetería y suministros de oficina.',
      'Mantener organización impecable de archivos confidenciales y directorios de contactos.',
      'Anticipar detalles logísticos de comités, visitas directivas y eventos institucionales.',
    ],
    essentialSkills: [
      'Comunicación verbal y escrita impecable (OIT / O*NET)',
      'Hospitalidad profesional y manejo sereno de prioridades',
      'Atención al detalle en agendas, actas y protocolos',
      'Colaboración discreta y confiable con múltiples áreas',
    ],
    competencies: ['Comunicación clara', 'Trato ejecutivo', 'Atención detalle', 'Colaboración'],
    future: [
      'Coordinación de agendas híbridas y herramientas colaborativas',
      'Síntesis asistida de minutas con verificación humana',
      'Ciberseguridad e higiene digital: protección de correos directivos, detección de suplantación y privacidad',
    ],
    modules: ['C04', 'W02', 'C05', 'P04'],
    goal: [4.5, 4.6, 4.4, 4.3],
    demo: [4.3, 4.4, 4.2, 4.2],
  },
  {
    id: 30,
    name: 'Especialista en Marketing Digital y Contenidos',
    category: 'Gerencia y especialistas estratégicos',
    desc: 'Diseña campañas digitales, contenidos claros y análisis de audiencias para posicionar la marca y generar demanda calificada.',
    academicProfile:
      'Bachillerato en Mercadeo, Comunicación Colectiva, Publicidad o Diseño Digital; dominio de analítica web (GA4), pauta digital, SEO y herramientas creativas; inglés B2 deseable.',
    experienceRef: '2 a 5 años gestionando estrategias de contenido, redes, SEO/SEM y pauta digital.',
    functions: [
      'Planificar calendarios editoriales y contenidos multiformato alineados a la voz de marca.',
      'Configurar, monitorear y optimizar campañas de pauta digital (Meta, Google, LinkedIn Ads).',
      'Analizar métricas de alcance, tráfico, conversión y costo por oportunidad en tableros periódicos.',
      'Aplicar buenas prácticas de SEO, redacción persuasiva y optimización de páginas de aterrizaje.',
      'Coordinar con el equipo comercial para alinear mensajes, materiales y calidad de prospectos.',
      'Integrar herramientas de IA generativa con revisión editorial humana, ética y verificación de datos.',
    ],
    essentialSkills: [
      'Redacción persuasiva y comprensión de audiencias (OIT / O*NET)',
      'Creatividad aplicada con foco en objetivos medibles',
      'Adaptabilidad rápida ante cambios de plataformas digitales',
      'Alineación comercial orientada al valor del cliente',
    ],
    competencies: ['Comunicación digital', 'Adaptabilidad', 'Criterio IA', 'Enfoque comercial'],
    future: [
      'Producción de contenidos híbrida humano-IA con criterio editorial',
      'Analítica de atribución respetuosa con privacidad sin cookies invasivas',
      'Búsqueda conversacional (GEO/SEO) y ecosistemas omnicanal',
    ],
    modules: ['C04', 'F01', 'F02', 'W04'],
    goal: [4.6, 4.5, 4.5, 4.3],
    demo: [4.4, 4.3, 4.4, 4.1],
  },
];

export const INITIAL_SESSIONS: EvaluationSession[] = [
  {
    code: 'INF-8421-DEMO',
    participantAlias: 'Participante Demo #042',
    profileName: 'Supervisor de personal',
    status: 'Completada',
    shieldSummary: 'Contexto documentado',
    shieldBadge: 'Contexto documentado',
    dateLabel: '21 dic 2026 (America/Costa_Rica)',
    modules: ['W01', 'W03', 'P04', 'F01'],
    validity: '7 días calendario',
    extendedTime: true,
    aiMode: 'Autónoma',
    executiveSummary:
      'Batería completada al 100% (4 de 4 módulos aplicados). El perfil observado destaca en colaboración entre turnos y muestra alineación sólida con la referencia esperada del puesto en liderazgo operativo y adaptabilidad. Como principal oportunidad formativa, conviene reforzar la toma de decisiones bajo presión y el seguimiento estructurado de indicadores diarios antes de consolidar autonomía plena.',
    sequenceSummary: 'Sesión de 28 min · 2 transiciones a segundo plano · Reconexión de 35 s.',
    participantNote: '«Recibí una llamada breve y perdí señal móvil durante unos segundos.»',
    reviewerNote: 'Contexto documentado por Evaluador Demo · Sin incidencia metodológica.',
    radarLabels: ['Liderazgo operativo', 'Toma de decisiones', 'Colaboración', 'Adaptabilidad', 'Seguimiento'],
    radarValues: [4.2, 3.5, 4.4, 4.2, 3.6],
    radarExpectedValues: [4.2, 4.2, 4.0, 4.1, 4.1],
    moduleMetrics: [
      {
        code: 'W01',
        name: 'W01 · Liderazgo y supervisión',
        scoreLabel: '20 / 24 puntos rúbrica',
        scoreScale5: 4.2,
        expectedScale5: 4.2,
        expectedLabel: '4.2 / 5.0 · Adecuado',
        percentage: 83,
        band: 'Adecuado / Esperado',
        practicalInterpretation:
          'Da instrucciones claras al equipo, coordina turnos con orden y acompaña correcciones en privado sin generar fricción innecesaria.',
        tone: 'primary',
      },
      {
        code: 'W03',
        name: 'W03 · Toma de decisiones',
        scoreLabel: '14 / 20 puntos rúbrica',
        scoreScale5: 3.5,
        expectedScale5: 4.2,
        expectedLabel: '4.2 / 5.0 · Adecuado',
        percentage: 70,
        band: 'Básico / En desarrollo',
        practicalInterpretation:
          'Resuelve bien incidentes rutinarios, pero ante dos urgencias simultáneas tiende a escalar antes de aplicar criterios rápidos de priorización.',
        tone: 'link',
      },
      {
        code: 'P04',
        name: 'P04 · Colaboración',
        scoreLabel: '4.4 / 5.0 escala',
        scoreScale5: 4.4,
        expectedScale5: 4.0,
        expectedLabel: '4.0 / 5.0 · Adecuado',
        percentage: 88,
        band: 'Destacado / Fortaleza',
        practicalInterpretation:
          'Facilita acuerdos entre áreas operativas y administrativas, escucha activamente al equipo y comparte información oportuna en los cambios de turno.',
        tone: 'primary',
      },
      {
        code: 'F01',
        name: 'F01 · Adaptabilidad (Future)',
        scoreLabel: '4.2 / 5.0 escala',
        scoreScale5: 4.2,
        expectedScale5: 4.1,
        expectedLabel: '4.1 / 5.0 · Adecuado',
        percentage: 84,
        band: 'Adecuado / Esperado',
        practicalInterpretation:
          'Adopta con disposición ajustes de procedimientos o herramientas digitales nuevas y ayuda a su equipo a probar cambios en tareas controladas.',
        tone: 'future',
      },
    ],
    strengths:
      'Prioriza la claridad en instrucciones operativas, construye acuerdos colaborativos entre turnos y valida información antes de escalar incidencias.',
    devActions:
      'Reforzar matrices de priorización en incidentes simultáneos y seguimiento semanal de indicadores operativos.',
    developmentPlan: [
      {
        priority: 'Prioridad alta',
        skill: 'Toma de decisiones y priorización operativa (W03)',
        action: 'Aplicar una matriz rápida de impacto vs. urgencia (seguridad, calidad, entrega) en incidentes de turno.',
        howToApply: 'Practicar durante 4 semanas revisando 2 casos reales de turno junto a jefatura antes de escalar, documentando criterio elegido y resultado.',
      },
      {
        priority: 'Prioridad media',
        skill: 'Seguimiento estructurado y retroalimentación (W01)',
        action: 'Estandarizar cierres breves de turno con indicadores visibles y conversaciones 1 a 1 usando el modelo Situación-Comportamiento-Impacto.',
        howToApply: 'Implementar una bitácora semanal de 15 minutos con 3 acuerdos concretos de mejora y verificación al siguiente ciclo.',
      },
      {
        priority: 'Potenciar',
        skill: 'Colaboración interáreas y cohesión de equipo (P04)',
        action: 'Aprovechar su fortaleza colaborativa para liderar reuniones cortas de traspaso entre turnos y acompañar la inducción de personal nuevo.',
        howToApply: 'Asignarle rol de referente par en la coordinación operativa semanal con logística y calidad.',
      },
    ],
    interviewGuide: [
      {
        focus: 'Profundizar en: Toma de decisiones bajo presión (W03)',
        question:
          'Cuéntame de una ocasión en la que surgieron dos problemas urgentes al mismo tiempo en tu turno. ¿Qué criterio utilizaste para decidir cuál atender primero y qué comunicaste al resto del equipo?',
        whatToObserve:
          'Claridad en la jerarquía de prioridades (seguridad/calidad primero), autonomía razonada y comunicación transparente de plazos.',
      },
      {
        focus: 'Profundizar en: Seguimiento de acuerdos operativos',
        question:
          'Describe un caso donde acordaste una corrección de procedimiento con un colaborador y el error volvió a repetirse la semana siguiente. ¿Cómo diste seguimiento?',
        whatToObserve:
          'Balance entre empatía y firmeza, verificación de causas raíz (capacitación vs. recursos) y registro de compromisos concretos.',
      },
      {
        focus: 'Profundizar en: Transferencia de adaptabilidad al equipo (F01)',
        question:
          'Cuando se introduce una nueva herramienta o regla interna y parte del equipo muestra resistencia, ¿qué pasos sigues durante las primeras dos semanas?',
        whatToObserve:
          'Escucha de objeciones reales, pruebas piloto controladas y acompañamiento práctico en el puesto.',
      },
    ],
    shieldEvents: [
      {
        timestamp: '09:14',
        label: 'Consentimiento informado otorgado',
        detail: 'Finalidad formativa aceptada antes de iniciar.',
      },
      {
        timestamp: '09:26',
        label: 'Transición a segundo plano (18 s)',
        detail: 'Atribuida por participante a llamada breve.',
      },
      {
        timestamp: '09:33',
        label: 'Reconexión de red (35 s)',
        detail: 'Progreso recuperado automáticamente desde respaldo local.',
      },
    ],
  },
  {
    code: 'INF-3910-DEMO',
    participantAlias: 'Participante Demo #038',
    profileName: 'Auxiliar administrativo',
    status: 'En progreso',
    shieldSummary: 'Registro disponible',
    shieldBadge: 'Registro disponible',
    dateLabel: '20 dic 2026 (America/Costa_Rica)',
    modules: ['C02', 'C04', 'C03', 'F02'],
    validity: '7 días calendario',
    extendedTime: false,
    aiMode: 'IA autorizada',
    executiveSummary:
      'Informe preliminar en progreso: se han completado 2 de 4 módulos asignados (C02 y C04), mientras que C03 (Razonamiento numérico) y F02 (Competencia digital e IA) siguen pendientes de aplicación. En lo evaluado hasta ahora sobresale una lógica secuencial rigurosa (C02) y una comprensión verbal funcional en desarrollo (C04); se recomienda completar los dos módulos restantes antes de cerrar conclusiones formativas.',
    sequenceSummary: 'Sesión activa · 2 de 4 módulos completados · Sin interrupciones reportadas.',
    participantNote: '«Sin observaciones registradas hasta el momento.»',
    reviewerNote: 'En curso; pendiente de finalización de C03 y F02 para revisión formativa completa.',
    radarLabels: ['Orden lógico', 'Comprensión verbal', 'Cálculo (pend.)', 'IA crítica (pend.)', 'Seguimiento'],
    radarValues: [4.4, 3.8, 0, 0, 3.9],
    radarExpectedValues: [4.0, 4.1, 4.0, 3.9, 4.0],
    moduleMetrics: [
      {
        code: 'C02',
        name: 'C02 · Razonamiento lógico',
        scoreLabel: '7 / 8 aciertos',
        scoreScale5: 4.4,
        expectedScale5: 4.0,
        expectedLabel: '4.0 / 5.0 · Adecuado',
        percentage: 88,
        band: 'Destacado / Fortaleza',
        practicalInterpretation:
          'Sigue secuencias administrativas con alta precisión, identifica reglas y detecta inconsistencias documentales antes de archivar o aprobar.',
        tone: 'primary',
      },
      {
        code: 'C04',
        name: 'C04 · Razonamiento verbal',
        scoreLabel: '12 / 16 puntos rúbrica',
        scoreScale5: 3.8,
        expectedScale5: 4.1,
        expectedLabel: '4.1 / 5.0 · Adecuado',
        percentage: 75,
        band: 'Básico / En desarrollo',
        practicalInterpretation:
          'Comprende bien instrucciones directas y correos estándar, pero requiere doble verificación cuando existen excepciones o cláusulas extensas.',
        tone: 'link',
      },
      {
        code: 'C03',
        name: 'C03 · Razonamiento numérico',
        scoreLabel: 'Pendiente de aplicación',
        scoreScale5: null,
        expectedScale5: 4.0,
        expectedLabel: '4.0 / 5.0 · Adecuado',
        percentage: 0,
        pending: true,
        band: 'Pendiente de aplicación',
        practicalInterpretation:
          'Módulo aún no completado por la persona participante. Evaluará soltura en tablas, porcentajes, conciliaciones básicas y control de facturas.',
        tone: 'link',
      },
      {
        code: 'F02',
        name: 'F02 · Competencia digital e IA',
        scoreLabel: 'Pendiente de aplicación',
        scoreScale5: null,
        expectedScale5: 3.9,
        expectedLabel: '3.9 / 5.0 · Adecuado',
        percentage: 0,
        pending: true,
        band: 'Pendiente de aplicación',
        practicalInterpretation:
          'Módulo aún no completado por la persona participante. Observará criterio al revisar borradores asistidos por IA y protección de datos sensibles.',
        tone: 'future',
      },
    ],
    strengths:
      'Mantiene orden secuencial al revisar documentos con reglas claras y verifica referencias paso a paso antes de avanzar.',
    devActions:
      'Completar los módulos pendientes C03 y F02 y reforzar la lectura crítica de correos con múltiples excepciones.',
    developmentPlan: [
      {
        priority: 'Prioridad alta',
        skill: 'Completar evaluación pendiente (C03 y F02)',
        action: 'Habilitar espacio tranquilo de 25 minutos dentro de la vigencia actual para finalizar Razonamiento numérico y Competencia digital e IA.',
        howToApply: 'Enviar recordatorio amable con código INF-3910-DEMO confirmando que los avances de C02 y C04 ya están resguardados.',
      },
      {
        priority: 'Prioridad media',
        skill: 'Comprensión verbal de instrucciones con excepciones (C04)',
        action: 'Adoptar listas breves de verificación para extraer plazos, responsables y excepciones en correos o políticas administrativas.',
        howToApply: 'Practicar el resumen en 3 puntos clave al recibir solicitudes extensas de proveedores o clientes internos.',
      },
      {
        priority: 'Potenciar',
        skill: 'Orden lógico y control documental (C02)',
        action: 'Canalizar su precisión secuencial hacia la estandarización de archivos digitales, expedientes y checklists de validación interna.',
        howToApply: 'Involucrarle en la revisión de flujos de facturación y ordenamiento de carpetas compartidas.',
      },
    ],
    interviewGuide: [
      {
        focus: 'Profundizar en: Comprensión de excepciones escritas (C04)',
        question:
          'Cuéntame cómo organizas tu trabajo cuando recibes un correo largo con varias solicitudes y una excepción importante de último minuto.',
        whatToObserve:
          'Método concreto para desglosar requisitos, confirmar dudas antes de ejecutar y evitar omisiones.',
      },
      {
        focus: 'Módulo pendiente: Manejo numérico cotidiano (C03)',
        question:
          'Mientras se completa el módulo C03, ¿qué tipo de cuadros, facturas o conciliaciones en Excel has manejado recientemente y cómo verificas que no haya errores de cálculo?',
        whatToObserve:
          'Hábitos de validación cruzada, uso de fórmulas básicas y manejo cuidadoso de cifras.',
      },
      {
        focus: 'Módulo pendiente: Uso responsable de IA y privacidad (F02)',
        question:
          'Si utilizaras una herramienta de IA para redactar un correo o resumir un documento administrativo, ¿qué datos evitarías ingresar y cómo revisarías el resultado?',
        whatToObserve:
          'Conciencia de confidencialidad (datos personales/clientes) y hábito de verificación humana del contenido.',
      },
    ],
    shieldEvents: [
      {
        timestamp: '14:05',
        label: 'Modalidad IA autorizada aceptada',
        detail: 'Declaración explícita de uso transparente de herramientas.',
      },
      {
        timestamp: '14:21',
        label: 'Pausa solicitada por participante',
        detail: 'Reanudación programada dentro del plazo vigente (restan C03 y F02).',
      },
    ],
  },
  {
    code: 'INF-5504-DEMO',
    participantAlias: 'Participante Demo #051',
    profileName: 'Servicio al cliente',
    status: 'Revisión',
    shieldSummary: 'Incidencias por contextualizar',
    shieldBadge: 'Por contextualizar',
    dateLabel: '19 dic 2026 (America/Costa_Rica)',
    modules: ['W02', 'P04', 'P03', 'C04'],
    validity: '72 horas',
    extendedTime: true,
    aiMode: 'Autónoma',
    executiveSummary:
      'Batería completada (4 de 4 módulos), con una incidencia técnica reportada por la persona en revisión Shield. Se observa una fortaleza destacada en empatía y orientación al servicio (W02) y una colaboración alineada con lo esperado (P04). El área prioritaria a fortalecer es la comprensión y síntesis escrita en casos con excepciones (C04), lo cual conviene explorar en entrevista considerando también el reinicio móvil reportado.',
    sequenceSummary: 'Sesión de 39 min · 1 cierre inesperado de navegador · Reporte voluntario enviado.',
    participantNote: '«Se reinició la pestaña del teléfono móvil al responder la pregunta 5.»',
    reviewerNote: 'Pendiente de documentación por parte del equipo evaluador.',
    radarLabels: ['Servicio y empatía', 'Colaboración', 'Valores laborales', 'Comprensión verbal', 'Registro escrito'],
    radarValues: [4.4, 4.3, 3.8, 2.8, 3.3],
    radarExpectedValues: [4.3, 4.2, 4.1, 4.0, 4.0],
    moduleMetrics: [
      {
        code: 'W02',
        name: 'W02 · Servicio al cliente',
        scoreLabel: '21 / 24 puntos rúbrica',
        scoreScale5: 4.4,
        expectedScale5: 4.3,
        expectedLabel: '4.3 / 5.0 · Adecuado',
        percentage: 88,
        band: 'Destacado / Fortaleza',
        practicalInterpretation:
          'Mantiene calma y trato cordial ante reclamos exigentes, escucha con empatía y ofrece alternativas claras desde el primer contacto.',
        tone: 'primary',
      },
      {
        code: 'P04',
        name: 'P04 · Colaboración',
        scoreLabel: '4.3 / 5.0 escala',
        scoreScale5: 4.3,
        expectedScale5: 4.2,
        expectedLabel: '4.2 / 5.0 · Adecuado',
        percentage: 86,
        band: 'Adecuado / Esperado',
        practicalInterpretation:
          'Coordina con compañeros de soporte y áreas internas para dar seguimiento a casos abiertos y mantener informado al cliente.',
        tone: 'link',
      },
      {
        code: 'P03',
        name: 'P03 · Valores laborales',
        scoreLabel: '15 / 20 puntos rúbrica',
        scoreScale5: 3.8,
        expectedScale5: 4.1,
        expectedLabel: '4.1 / 5.0 · Adecuado',
        percentage: 75,
        band: 'Básico / En desarrollo',
        practicalInterpretation:
          'Muestra apego a la transparencia con el cliente, aunque en dilemas entre agilizar una entrega o cumplir una política estricta requiere guía clara de escalamiento.',
        tone: 'primary',
      },
      {
        code: 'C04',
        name: 'C04 · Razonamiento verbal',
        scoreLabel: '9 / 16 puntos rúbrica',
        scoreScale5: 2.8,
        expectedScale5: 4.0,
        expectedLabel: '4.0 / 5.0 · Adecuado',
        percentage: 56,
        band: 'Inicial / Requiere fortalecimiento',
        practicalInterpretation:
          'Presenta dificultad para identificar detalles de excepción en políticas escritas extensas; conviene validar si influyó la interrupción móvil reportada en Shield.',
        tone: 'future',
      },
    ],
    strengths:
      'Responde con contención empática, genera confianza rápidamente y coordina bien con el equipo para resolver solicitudes cotidianas.',
    devActions:
      'Fortalecer lectura de políticas con excepciones, síntesis escrita en tickets CRM y validar el contexto del reinicio técnico reportado.',
    developmentPlan: [
      {
        priority: 'Prioridad alta',
        skill: 'Comprensión y síntesis escrita de casos complejos (C04)',
        action: 'Entrenar lectura de guías de políticas mediante fichas resumidas y plantillas estructuradas de registro en CRM (hecho, regla aplicada, próximo paso).',
        howToApply: 'Revisar 5 tickets semanales junto a supervisión durante el primer mes y, si se estima oportuno por el reinicio móvil, ofrecer re-aplicación breve de C04 en entorno estable.',
      },
      {
        priority: 'Prioridad media',
        skill: 'Criterio ante excepciones y escalamiento de políticas (P03)',
        action: 'Clarificar límites de autorización en servicio al cliente para decidir cuándo resolver directamente y cuándo escalar a jefatura.',
        howToApply: 'Realizar 2 juegos de rol breves con dilemas reales de garantía, reembolso y privacidad de datos.',
      },
      {
        priority: 'Potenciar',
        skill: 'Atención empática y desescalamiento emocional (W02)',
        action: 'Aprovechar su trato cercano en canales de voz o atención presencial para fidelizar cuentas sensibles y modelar tono positivo en el equipo.',
        howToApply: 'Documentar sus mejores frases de contención como referencia práctica para el equipo de atención.',
      },
    ],
    interviewGuide: [
      {
        focus: 'Profundizar en: Lectura de políticas y síntesis escrita (C04)',
        question:
          'Cuando un cliente pregunta por una excepción que aparece en un manual extenso, ¿cómo verificas la regla exacta y cómo redactas el resumen en el sistema para que otro compañero continúe el caso?',
        whatToObserve:
          'Hábito de consultar la fuente oficial sin improvisar y capacidad de resumir hechos clave con claridad.',
      },
      {
        focus: 'Profundizar en: Criterio ante presión del cliente (P03)',
        question:
          'Cuéntame de una situación en la que un cliente molesto te pidió saltarte un procedimiento interno para agilizar una solución. ¿Cómo manejaste la conversación?',
        whatToObserve:
          'Respeto a normas y privacidad sin perder empatía, ofreciendo alternativas válidas o escalamiento transparente.',
      },
      {
        focus: 'Contextualizar experiencia de evaluación (Shield)',
        question:
          'Notamos que reportaste un reinicio en el teléfono durante la evaluación. ¿Sentiste que esa interrupción afectó tu concentración en la lectura de casos escritos?',
        whatToObserve:
          'Diálogo abierto y respetuoso para decidir con criterio humano si se requiere un ejercicio complementario en condiciones estables.',
      },
    ],
    shieldEvents: [
      {
        timestamp: '11:02',
        label: 'Consentimiento informado otorgado',
        detail: 'Inicio verificado con código INF-5504-DEMO.',
      },
      {
        timestamp: '11:24',
        label: 'Recarga de pestaña reportada',
        detail: 'El participante informó reinicio inesperado en dispositivo móvil.',
      },
    ],
  },
];

export const DEMO_QUESTIONS: DemoQuestion[] = [
  {
    id: 'q1',
    moduleCode: 'C02',
    prompt:
      'Si el lote B siempre se inspecciona después del lote A y antes del lote C, ¿cuál secuencia es válida?',
    options: [
      'Lote B → Lote A → Lote C',
      'Lote A → Lote B → Lote C',
      'Lote C → Lote B → Lote A',
    ],
    correctIndex: 1,
  },
  {
    id: 'q2',
    moduleCode: 'W01',
    prompt:
      'Un integrante de tu equipo comete un error repetido al cerrar un turno. ¿Qué primer paso priorizas?',
    options: [
      'Reportar directamente la falta sin conversar con la persona',
      'Revisar el procedimiento en privado con ejemplos concretos y acordar apoyo',
      'Ignorar el incidente para evitar fricción con el turno',
    ],
    correctIndex: 1,
  },
  {
    id: 'q3',
    moduleCode: 'W03',
    prompt:
      'Tienes dos solicitudes simultáneas con el mismo plazo: una afecta seguridad operativa y otra es un reporte interno rutinario. ¿Cómo procedes?',
    options: [
      'Atiendes primero la de seguridad y comunicas con transparencia el ajuste al reporte interno',
      'Atiendes primero el reporte interno porque llegó antes al correo',
      'Esperas a recibir un recordatorio antes de priorizar',
    ],
    correctIndex: 0,
  },
  {
    id: 'q4',
    moduleCode: 'F01',
    prompt:
      'Se adopta una herramienta digital nueva que cambia parte de tu flujo semanal. ¿Cuál acción aporta más al equipo?',
    options: [
      'Seguir usando el método anterior hasta que sea obligatorio cambiar',
      'Probarla en una tarea pequeña, documentar dudas y compartir hallazgos breves',
      'Delegar por completo el uso de la herramienta a otra área',
    ],
    correctIndex: 1,
  },
];

export const ONBOARDING_SLIDES = [
  {
    eyebrow: 'Paso 1 de 4 · Visión',
    title: 'Descubre el potencial',
    desc: 'Explora evaluaciones por puesto y competencia con un enfoque humano, descriptivo y libre de rankings automáticos.',
  },
  {
    eyebrow: 'Paso 2 de 4 · Infinity Assess',
    title: 'Configura baterías por puesto',
    desc: 'Selecciona entre 30 perfiles profesionales de Costa Rica o crea uno personalizado ajustando los 21 módulos formativos.',
  },
  {
    eyebrow: 'Paso 3 de 4 · Infinity Talent Shield',
    title: 'Comparte una evaluación',
    desc: 'Envía un código individual con aviso previo de privacidad, consentimiento informado y trazabilidad justa.',
  },
  {
    eyebrow: 'Paso 4 de 4 · Infinity Analytics & Future',
    title: 'Resultados que orientan el desarrollo',
    desc: 'Consulta gráficas comparables y competencias prospectivas 2035–2040 para acompañar planes de crecimiento.',
  },
];

export function calcModulesMinutes(moduleCodes: string[]): number {
  return moduleCodes.reduce((total, code) => {
    const found = ASSESSMENT_MODULES.find((m) => m.id === code);
    return total + (found ? found.durationMin : 10);
  }, 0);
}
