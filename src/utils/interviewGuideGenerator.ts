import { JobProfile } from '../types/infinity';

export type InterviewSectionKey =
  | 'experiencia'
  | 'oit2030'
  | 'situacionales'
  | 'digitalIA';

export interface InterviewChecklistQuestion {
  id: string;
  section: InterviewSectionKey;
  question: string;
  evidenceHint: string;
}

export interface InterviewChecklistSection {
  key: InterviewSectionKey;
  letter: 'a' | 'b' | 'c' | 'd';
  title: string;
  subtitle: string;
  questions: InterviewChecklistQuestion[];
}

function lowerFirst(str: string): string {
  const trimmed = str.trim().replace(/\.$/, '');
  if (!trimmed) return trimmed;
  // Keep acronyms like TI, CRM, BPM, CCSS, IA uppercase
  if (/^[A-ZÁÉÍÓÚÑ]{2,}/.test(trimmed)) return trimmed;
  return trimmed.charAt(0).toLowerCase() + trimmed.slice(1);
}

function getSituationalByCategory(profile: JobProfile): InterviewChecklistQuestion[] {
  const role = profile.name;
  switch (profile.category) {
    case 'Operativos y servicios':
      return [
        {
          id: `${profile.id}-sit-1`,
          section: 'situacionales',
          question: `Imagina que durante un turno de alta demanda como ${role} detectas una condición insegura o un faltante de insumo crítico. ¿Qué haces primero y a quién avisas?`,
          evidenceHint: 'Prioriza seguridad y calidad antes que velocidad; comunica oportunamente sin improvisar.',
        },
        {
          id: `${profile.id}-sit-2`,
          section: 'situacionales',
          question:
            'Si un compañero de turno deja una tarea pendiente o un registro incompleto que afecta tu arranque, ¿cómo abordas la situación para resolver el trabajo sin generar conflicto?',
          evidenceHint: 'Resuelve constructivamente, documenta con claridad y evita reproches personales.',
        },
        {
          id: `${profile.id}-sit-3`,
          section: 'situacionales',
          question:
            'Recibes una solicitud urgente que se sale ligeramente del procedimiento habitual. ¿Cómo decides si puedes atenderla directamente o si debes consultar con supervisión?',
          evidenceHint: 'Reconoce límites de autorización, cuida protocolos y pide confirmación cuando corresponde.',
        },
        {
          id: `${profile.id}-sit-4`,
          section: 'situacionales',
          question:
            'Cuéntame de una ocasión en la que cometiste o presenciaste un error operativo cotidiano. ¿Cómo lo corregiste y qué cambiaste para evitar que se repitiera?',
          evidenceHint: 'Asume responsabilidad con transparencia y propone medidas preventivas simples.',
        },
      ];
    case 'Administrativos y profesionales':
      return [
        {
          id: `${profile.id}-sit-1`,
          section: 'situacionales',
          question: `Supón que como ${role} descubres una inconsistencia en datos o documentos a pocas horas de un cierre o entrega formal. ¿Cuál es tu secuencia de pasos?`,
          evidenceHint: 'Verifica fuente original, dimensiona el impacto, comunica proactivamente y corrige con trazabilidad.',
        },
        {
          id: `${profile.id}-sit-2`,
          section: 'situacionales',
          question:
            'Dos áreas internas te envían solicitudes urgentes para el mismo día con información incompleta. ¿Cómo priorizas y qué acuerdas con cada solicitante?',
          evidenceHint: 'Establece criterios claros de prioridad, solicita datos faltantes y negocia plazos realistas.',
        },
        {
          id: `${profile.id}-sit-3`,
          section: 'situacionales',
          question:
            'Un usuario interno o cliente externo te pide compartir información confidencial por un canal informal para agilizar el trámite. ¿Cómo respondes?',
          evidenceHint: 'Protege privacidad y normas internas (Ley N.° 8968) ofreciendo una alternativa segura y cordial.',
        },
        {
          id: `${profile.id}-sit-4`,
          section: 'situacionales',
          question:
            'Describe un caso donde debiste explicar un hallazgo técnico o administrativo complejo a alguien de otra área sin formación especializada.',
          evidenceHint: 'Traduce información técnica a lenguaje claro, accionable y libre de jerga innecesaria.',
        },
      ];
    case 'Supervisión y coordinación':
      return [
        {
          id: `${profile.id}-sit-1`,
          section: 'situacionales',
          question: `En tu rol de ${role}, un integrante con buen desempeño habitual empieza a incumplir estándares durante dos semanas seguidas. ¿Cómo conduces la conversación 1 a 1?`,
          evidenceHint: 'Conversa en privado con hechos observables, escucha causas reales y acuerda plan de apoyo.',
        },
        {
          id: `${profile.id}-sit-2`,
          section: 'situacionales',
          question:
            'Tienes dos incidentes simultáneos: uno compromete la seguridad o un cliente clave y otro afecta un indicador interno semanal. ¿Cómo distribuyes al equipo y comunicas el ajuste?',
          evidenceHint: 'Delega con claridad, protege lo crítico primero y mantiene informadas a las partes.',
        },
        {
          id: `${profile.id}-sit-3`,
          section: 'situacionales',
          question:
            'Surge un desacuerdo recurrente entre tu equipo y otra área por tiempos de entrega o traspasos. ¿Qué pasos tomas para construir un acuerdo sostenible?',
          evidenceHint: 'Enfoque colaborativo basado en datos y acuerdos claros de servicio, no en culpas.',
        },
        {
          id: `${profile.id}-sit-4`,
          section: 'situacionales',
          question:
            'Se anuncia un cambio operativo que genera dudas o resistencia en parte del equipo. ¿Cómo acompañas la transición durante las primeras dos semanas?',
          evidenceHint: 'Escucha objeciones, explica el propósito, prueba en pequeño y da seguimiento cercano.',
        },
      ];
    case 'Gerencia y especialistas estratégicos':
      return [
        {
          id: `${profile.id}-sit-1`,
          section: 'situacionales',
          question: `Asumiendo el rol de ${role}, debes presentar una decisión con recursos limitados que afecta metas de dos áreas distintas. ¿Cómo preparas el análisis y alineas a los líderes?`,
          evidenceHint: 'Integra datos, riesgos y escenarios, facilita acuerdos ejecutivos y comunica criterios claros.',
        },
        {
          id: `${profile.id}-sit-2`,
          section: 'situacionales',
          question:
            'Un proyecto estratégico muestra señales tempranas de desvío en alcance o adopción. ¿Qué indicadores revisas y cómo decides entre ajustar el plan o redirigir prioridades?',
          evidenceHint: 'Anticipación basada en evidencia, transparencia hacia dirección y capacidad de corrección ágil.',
        },
        {
          id: `${profile.id}-sit-3`,
          section: 'situacionales',
          question:
            'Debes impulsar una iniciativa de mejora o transformación que requiere colaboración de áreas con agendas saturadas. ¿Cómo logras patrocinio y compromiso real?',
          evidenceHint: 'Construye valor compartido, define hitos manejables y gestiona expectativas con empatía.',
        },
        {
          id: `${profile.id}-sit-4`,
          section: 'situacionales',
          question:
            'Cuéntame de una decisión compleja donde existía incertidumbre parcial en los datos. ¿Cómo mitigaste riesgos y evaluaste el resultado posteriormente?',
          evidenceHint: 'Criterio equilibrado, definición de controles mínimos y aprendizaje documentado.',
        },
      ];
  }
}

/**
 * Generates a structured 16-question interview guide tailored to any of the 30 Costa Rica profiles
 * (or custom organization profiles), organized in 4 sections:
 * (a) Experiencia y funciones (5)
 * (b) Competencias OIT 2030 (4)
 * (c) Preguntas situacionales (4)
 * (d) Adaptación digital / IA (3)
 * Total: 16 practical questions with interactive evidence cues.
 */
export function generateProfileInterviewGuide(
  profile: JobProfile
): InterviewChecklistSection[] {
  const fns = profile.functions;
  const essentials =
    profile.essentialSkills.length >= 4
      ? profile.essentialSkills.slice(0, 4)
      : [
          ...profile.essentialSkills,
          ...profile.competencies.map((c) => `${c} aplicada al puesto`),
        ].slice(0, 4);
  const futures =
    profile.future.length >= 3
      ? profile.future.slice(0, 3)
      : [
          ...profile.future,
          'Uso responsable y verificado de herramientas digitales e IA',
          'Aprendizaje continuo ante cambios tecnológicos',
        ].slice(0, 3);

  const experienceQuestions: InterviewChecklistQuestion[] = [
    {
      id: `${profile.id}-exp-1`,
      section: 'experiencia',
      question: `Respecto al perfil referencial (${profile.experienceRef}), ¿qué experiencias previas consideras que te preparan mejor para desempeñarte como ${profile.name}?`,
      evidenceHint: 'Conecta trayectoria concreta y formación con el alcance real del puesto en Costa Rica.',
    },
    {
      id: `${profile.id}-exp-2`,
      section: 'experiencia',
      question: `Una función central del puesto es ${lowerFirst(fns[0] || 'ejecutar los procesos clave del área')}. ¿Cómo has llevado a cabo esta tarea en tu experiencia y qué estándares cuidas?`,
      evidenceHint: 'Describe método paso a paso, herramientas utilizadas y controles de calidad.',
    },
    {
      id: `${profile.id}-exp-3`,
      section: 'experiencia',
      question: `¿Cuál ha sido tu experiencia al ${lowerFirst(fns[1] || 'coordinar entregas y prioridades del área')}? Comparte un ejemplo reciente y el resultado logrado.`,
      evidenceHint: 'Aporta ejemplos verificables (qué hizo directamente la persona, no solo el equipo).',
    },
    {
      id: `${profile.id}-exp-4`,
      section: 'experiencia',
      question: `En relación con ${lowerFirst(fns[2] || 'documentar avances e indicadores básicos')}, ¿qué hábitos o controles utilizas para evitar errores u omisiones?`,
      evidenceHint: 'Evidencia orden, trazabilidad y atención consistente al detalle.',
    },
    {
      id: `${profile.id}-exp-5`,
      section: 'experiencia',
      question: `Considerando ${lowerFirst(fns[3] || 'identificar mejoras operativas y coordinar con otras áreas')}, ¿qué mejora práctica has propuesto o implementado en un trabajo anterior?`,
      evidenceHint: 'Muestra iniciativa realista y comprensión del impacto de su trabajo en el equipo.',
    },
  ];

  const oitQuestions: InterviewChecklistQuestion[] = essentials.map(
    (skill, idx) => {
      const cleanSkill = skill.replace(/\s*\([^)]*\)\s*/g, '').trim();
      const prompts = [
        `Dentro del marco OIT 2030, este rol valora «${cleanSkill}». Cuéntame una situación real donde esa habilidad marcó la diferencia en tu trabajo.`,
        `¿Cómo aplicas en el día a día la competencia de «${cleanSkill}» cuando el ritmo de trabajo aumenta o cambian las prioridades?`,
        `Dame un ejemplo de una ocasión en la que recibiste retroalimentación relacionada con «${cleanSkill}». ¿Qué ajustaste a partir de esa conversación?`,
        `Si te integraras hoy al equipo como ${profile.name}, ¿qué acciones concretas reflejarían tu dominio de «${cleanSkill}» durante los primeros 60 días?`,
      ];
      return {
        id: `${profile.id}-oit-${idx + 1}`,
        section: 'oit2030' as const,
        question: prompts[idx % prompts.length],
        evidenceHint: `Observar comportamientos concretos asociados a ${lowerFirst(cleanSkill)} sin respuestas genéricas.`,
      };
    }
  );

  const situationalQuestions = getSituationalByCategory(profile);

  const digitalQuestions: InterviewChecklistQuestion[] = [
    {
      id: `${profile.id}-dig-1`,
      section: 'digitalIA',
      question: `Pensando en el horizonte de evolución del puesto (${lowerFirst(futures[0])}), ¿qué herramientas digitales o sistemas has aprendido recientemente y cómo los incorporaste a tu rutina?`,
      evidenceHint: 'Curiosidad práctica, autonomía para aprender y aplicación útil en tareas reales.',
    },
    {
      id: `${profile.id}-dig-2`,
      section: 'digitalIA',
      question: `En relación con «${lowerFirst(futures[1])}», si utilizaras una herramienta de inteligencia artificial o automatización como apoyo en este rol, ¿qué información nunca ingresarías y cómo verificarías el resultado?`,
      evidenceHint: 'Criterio crítico humano, protección de datos confidenciales (Ley N.° 8968) y verificación de precisión.',
    },
    {
      id: `${profile.id}-dig-3`,
      section: 'digitalIA',
      question: `Ante cambios tecnológicos como «${lowerFirst(futures[2])}», ¿cómo prefieres capacitarte y qué apoyo te ayuda a adoptar nuevas prácticas con confianza?`,
      evidenceHint: 'Disposición al aprendizaje continuo y claridad sobre cómo transfiere conocimiento al trabajo.',
    },
  ];

  return [
    {
      key: 'experiencia',
      letter: 'a',
      title: 'Experiencia y funciones del puesto',
      subtitle: 'Validación práctica de trayectoria, hábitos de trabajo y alcance cotidiano (5 preguntas)',
      questions: experienceQuestions,
    },
    {
      key: 'oit2030',
      letter: 'b',
      title: 'Competencias esenciales OIT 2030 / O*NET',
      subtitle: 'Habilidades humanas y transversales clave del rol (4 preguntas)',
      questions: oitQuestions,
    },
    {
      key: 'situacionales',
      letter: 'c',
      title: 'Preguntas situacionales y criterio práctico',
      subtitle: 'Escenarios reales de priorización, comunicación y manejo de excepciones (4 preguntas)',
      questions: situationalQuestions,
    },
    {
      key: 'digitalIA',
      letter: 'd',
      title: 'Adaptación digital e IA (Infinity Future 2035–2040)',
      subtitle: 'Aprendizaje continuo, herramientas digitales y criterio ético humano-IA (3 preguntas)',
      questions: digitalQuestions,
    },
  ];
}
