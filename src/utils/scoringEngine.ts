import bigFiveItems from '../data/items/ipip-big5-50.json';
import bigFiveInterpretations from '../data/interpretations/bigfive-interpretations.json';
import gseItems from '../data/items/openscales/gse-10.json';
import rsesItems from '../data/items/openscales/rses-10.json';
import swlsItems from '../data/items/openscales/swls-5.json';
import openScalesInterpretations from '../data/interpretations/openscales/openscales-interpretations.json';
import c01Items from '../data/items/aptitudes/c01-espacial.json';
import c02Items from '../data/items/aptitudes/c02-logico.json';
import c03Items from '../data/items/aptitudes/c03-numerico.json';
import c04Items from '../data/items/aptitudes/c04-verbal.json';
import c05Items from '../data/items/aptitudes/c05-atencion.json';
import aptitudesInterpretations from '../data/interpretations/aptitudes/aptitudes-interpretations.json';
import c01Interpretations from '../data/interpretations/aptitudes/c01-espacial-interpretations.json';
import p03Items from '../data/items/personality/p03-valores.json';
import p04Items from '../data/items/personality/p04-colaboracion.json';
import p05Items from '../data/items/personality/p05-inteligencia-emocional.json';
import p06Items from '../data/items/personality/p06-bajo-presion.json';
import p07Items from '../data/items/personality/p07-motivadores.json';
import p08Items from '../data/items/personality/p08-16factors.json';
import personalityInterpretations from '../data/interpretations/personality/personality-interpretations.json';
import p08Interpretations from '../data/interpretations/personality/p08-16factors-interpretations.json';
import w01Items from '../data/items/competencies/w01-liderazgo.json';
import w02Items from '../data/items/competencies/w02-servicio-cliente.json';
import w03Items from '../data/items/competencies/w03-toma-decisiones.json';
import w04Items from '../data/items/competencies/w04-comercial.json';
import w05Items from '../data/items/competencies/w05-simulacion.json';
import f01Items from '../data/items/competencies/f01-adaptabilidad.json';
import f02Items from '../data/items/competencies/f02-competencia-ia.json';
import f03Items from '../data/items/competencies/f03-hibrido.json';
import competenciesInterpretations from '../data/interpretations/competencies/competencies-interpretations.json';
import f03Interpretations from '../data/interpretations/competencies/f03-hibrido-interpretations.json';

export type BigFiveDimension = 'E' | 'A' | 'C' | 'N' | 'O';

export interface BigFiveItem {
  id: number;
  dimension: BigFiveDimension;
  text: string;
  reverse: boolean;
}

export interface BigFiveDimensionResult {
  dimension: BigFiveDimension;
  label: string;
  scale5: number;
  normalized100: number;
  answeredCount: number;
  levelKey: 'low' | 'medium' | 'high';
  facets: string[];
  summary: string;
  workStyle: string;
  strength: string;
  development: string;
  interviewTip: string;
}

export interface BigFiveScoreReport {
  dimensions: Record<BigFiveDimension, BigFiveDimensionResult>;
  overallScale5: number;
  answeredCount: number;
}

const DIMENSION_LABELS: Record<BigFiveDimension, string> = {
  E: 'Extraversión',
  A: 'Amabilidad',
  C: 'Responsabilidad',
  N: 'Estabilidad / Sensibilidad',
  O: 'Apertura a la experiencia',
};

export const BIG_FIVE_ITEMS: BigFiveItem[] = bigFiveItems as BigFiveItem[];

export function reverseLikert5(value: number): number {
  return 6 - value;
}

export function scoreBigFiveAnswers(
  answers: Record<string, number>
): BigFiveScoreReport | null {
  const buckets: Record<BigFiveDimension, number[]> = {
    E: [],
    A: [],
    C: [],
    N: [],
    O: [],
  };

  let totalAnswered = 0;

  for (const item of BIG_FIVE_ITEMS) {
    const key = `p01_${item.id}`;
    const raw = answers[key] ?? answers[String(item.id)];
    if (typeof raw !== 'number' || raw < 1 || raw > 5) continue;
    const scored = item.reverse ? reverseLikert5(raw) : raw;
    buckets[item.dimension].push(scored);
    totalAnswered += 1;
  }

  if (totalAnswered === 0) return null;

  const dimensions = {} as Record<BigFiveDimension, BigFiveDimensionResult>;
  let sumScale5 = 0;
  let activeDims = 0;

  (['E', 'A', 'C', 'N', 'O'] as BigFiveDimension[]).forEach((dim) => {
    const vals = buckets[dim];
    const avg =
      vals.length > 0
        ? vals.reduce((acc, v) => acc + v, 0) / vals.length
        : 3.0;
    const scale5 = Number(avg.toFixed(1));
    const normalized100 = Math.round(((scale5 - 1) / 4) * 100);
    const levelKey: 'low' | 'medium' | 'high' =
      normalized100 <= 35 ? 'low' : normalized100 <= 65 ? 'medium' : 'high';
    const domainMeta = (bigFiveInterpretations as Record<string, any>)[dim];
    const interp = domainMeta[levelKey];

    dimensions[dim] = {
      dimension: dim,
      label: DIMENSION_LABELS[dim],
      scale5,
      normalized100,
      answeredCount: vals.length,
      levelKey,
      facets: domainMeta.facets || [],
      summary: interp.summary,
      workStyle: interp.workStyle || '',
      strength: interp.strength,
      development: interp.development,
      interviewTip: interp.interviewTip,
    };
    if (vals.length > 0) {
      sumScale5 += scale5;
      activeDims += 1;
    }
  });

  const overallScale5 =
    activeDims > 0 ? Number((sumScale5 / activeDims).toFixed(1)) : 3.0;

  return {
    dimensions,
    overallScale5,
    answeredCount: totalAnswered,
  };
}

export type OpenScaleCode = 'P03' | 'P05' | 'P06';

export interface OpenScaleItem {
  id: number;
  dimension: 'GSE' | 'RSES' | 'SWLS';
  text: string;
  reverse: boolean;
}

export const OPEN_SCALE_ITEMS: Record<OpenScaleCode, OpenScaleItem[]> = {
  P03: gseItems as OpenScaleItem[],
  P05: rsesItems as OpenScaleItem[],
  P06: swlsItems as OpenScaleItem[],
};

export interface OpenScaleResult {
  moduleCode: OpenScaleCode;
  scaleKey: 'GSE' | 'RSES' | 'SWLS';
  name: string;
  tag: string;
  scale5: number;
  normalized100: number;
  summary: string;
  recommendation: string;
}

export function scoreOpenScaleAnswers(
  moduleCode: OpenScaleCode,
  answers: Record<string, number>
): OpenScaleResult | null {
  const items = OPEN_SCALE_ITEMS[moduleCode];
  if (!items || items.length === 0) return null;
  const prefix = `${moduleCode.toLowerCase()}_`;
  const values: number[] = [];

  for (const item of items) {
    const raw = answers[`${prefix}${item.id}`];
    if (typeof raw !== 'number' || raw < 1 || raw > 5) continue;
    values.push(item.reverse ? reverseLikert5(raw) : raw);
  }

  if (values.length === 0) return null;
  const avg = values.reduce((acc, v) => acc + v, 0) / values.length;
  const scale5 = Number(avg.toFixed(1));
  const normalized100 = Math.round(((scale5 - 1) / 4) * 100);
  const levelKey: 'low' | 'medium' | 'high' =
    normalized100 <= 35 ? 'low' : normalized100 <= 65 ? 'medium' : 'high';
  const scaleKey = items[0].dimension;
  const meta = (openScalesInterpretations as Record<string, any>)[scaleKey];

  return {
    moduleCode,
    scaleKey,
    name: meta.name,
    tag: meta.tag,
    scale5,
    normalized100,
  };
}

export interface MultipleChoiceItem {
  id: number;
  dimension: string;
  text: string;
  options: string[];
  correctIndex: number;
}

export interface MultipleChoiceScoreResult {
  correctCount: number;
  totalCount: number;
  percentage: number;
  scale5: number;
}

export function scoreMultipleChoice(
  items: MultipleChoiceItem[],
  answers: Record<string, number>,
  keyPrefix: string
): MultipleChoiceScoreResult | null {
  let answered = 0;
  let correctCount = 0;

  for (const item of items) {
    const chosen = answers[`${keyPrefix}${item.id}`];
    if (typeof chosen !== 'number') continue;
    answered += 1;
    if (chosen === item.correctIndex) {
      correctCount += 1;
    }
  }

  if (answered === 0) return null;
  const totalCount = items.length;
  const percentage = Math.round((correctCount / totalCount) * 100);
  const scale5 = Number((1 + (percentage / 100) * 4).toFixed(1));

  return {
    correctCount,
    totalCount,
    percentage,
    scale5,
  };
}

export interface SituationalOption {
  label: string;
  score: 1 | 2 | 3 | 4;
}

export interface SituationalItem {
  id: number;
  dimension: string;
  text: string;
  options: SituationalOption[];
}

export interface SituationalScoreResult {
  dimensions: Record<string, number>;
  overallScale5: number;
  answeredCount: number;
}

export function scoreSituational(
  items: SituationalItem[],
  answers: Record<string, number>,
  keyPrefix: string
): SituationalScoreResult | null {
  const buckets: Record<string, number[]> = {};
  let answeredCount = 0;

  for (const item of items) {
    const chosenIdx = answers[`${keyPrefix}${item.id}`];
    if (typeof chosenIdx !== 'number') continue;
    const option = item.options[chosenIdx];
    if (!option) continue;
    answeredCount += 1;
    if (!buckets[item.dimension]) buckets[item.dimension] = [];
    buckets[item.dimension].push(option.score);
  }

  if (answeredCount === 0) return null;

  const dimensions: Record<string, number> = {};
  let sum = 0;
  let dimCount = 0;

  Object.entries(buckets).forEach(([dim, scores]) => {
    const avg4 = scores.reduce((a, b) => a + b, 0) / scores.length;
    const scale5 = Number((1 + ((avg4 - 1) / 3) * 4).toFixed(1));
    dimensions[dim] = scale5;
    sum += scale5;
    dimCount += 1;
  });

  return {
    dimensions,
    overallScale5: dimCount > 0 ? Number((sum / dimCount).toFixed(1)) : 3.0,
    answeredCount,
  };
}

export type PersonalityCode = 'P03' | 'P04' | 'P05' | 'P06' | 'P07';

export interface PersonalityLikertItem {
  id: number;
  dimension: string;
  text: string;
  reverse: boolean;
}

export const PERSONALITY_LIKERT_ITEMS: Record<
  Exclude<PersonalityCode, 'P04'>,
  PersonalityLikertItem[]
> = {
  P03: p03Items as PersonalityLikertItem[],
  P05: p05Items as PersonalityLikertItem[],
  P06: p06Items as PersonalityLikertItem[],
  P07: p07Items as PersonalityLikertItem[],
};

export const P04_SJT_ITEMS: SituationalItem[] = p04Items as SituationalItem[];

export interface PersonalityModuleReport {
  moduleCode: PersonalityCode;
  name: string;
  tag: string;
  scale5: number;
  normalized100: number;
  summary: string;
  strength: string;
  development: string;
}

export function scorePersonalityModule(
  moduleCode: PersonalityCode,
  answers: Record<string, number>
): PersonalityModuleReport | null {
  let scale5 = 0;

  if (moduleCode === 'P04') {
    const sjt = scoreSituational(P04_SJT_ITEMS, answers, 'p04_');
    if (!sjt) return null;
    scale5 = sjt.overallScale5;
  } else {
    const items = PERSONALITY_LIKERT_ITEMS[moduleCode];
    const prefix = `${moduleCode.toLowerCase()}_`;
    const vals: number[] = [];
    for (const item of items) {
      const raw = answers[`${prefix}${item.id}`];
      if (typeof raw !== 'number' || raw < 1 || raw > 5) continue;
      vals.push(item.reverse ? reverseLikert5(raw) : raw);
    }
    if (vals.length === 0) return null;
    scale5 = Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
  }

  const normalized100 = Math.round(((scale5 - 1) / 4) * 100);
  const levelKey: 'low' | 'medium' | 'high' =
    normalized100 <= 35 ? 'low' : normalized100 <= 65 ? 'medium' : 'high';
  const meta = (personalityInterpretations as Record<string, any>)[moduleCode];

  return {
    moduleCode,
    name: meta.name,
    tag: meta.tag,
    scale5,
    normalized100,
    summary: meta[levelKey].summary,
    strength: meta[levelKey].strength,
    development: meta[levelKey].development,
  };
}

export type AptitudeCode = 'C01' | 'C02' | 'C03' | 'C04' | 'C05';

export const APTITUDE_ITEMS: Record<AptitudeCode, MultipleChoiceItem[]> = {
  C01: c01Items as MultipleChoiceItem[],
  C02: c02Items as MultipleChoiceItem[],
  C03: c03Items as MultipleChoiceItem[],
  C04: c04Items as MultipleChoiceItem[],
  C05: c05Items as MultipleChoiceItem[],
};

export interface AptitudeModuleReport extends MultipleChoiceScoreResult {
  moduleCode: AptitudeCode;
  name: string;
  summary: string;
  recommendation: string;
}

export function scoreAptitudeModule(
  moduleCode: AptitudeCode,
  answers: Record<string, number>
): AptitudeModuleReport | null {
  const items = APTITUDE_ITEMS[moduleCode];
  const res = scoreMultipleChoice(items, answers, `${moduleCode.toLowerCase()}_`);
  if (!res) return null;
  const levelKey: 'low' | 'medium' | 'high' =
    res.percentage <= 45 ? 'low' : res.percentage <= 75 ? 'medium' : 'high';
  const allAptMeta = {
    ...(aptitudesInterpretations as Record<string, any>),
    ...(c01Interpretations as Record<string, any>),
  };
  const meta = allAptMeta[moduleCode];

  return {
    ...res,
    moduleCode,
    name: meta.name,
  };
}

export type CompetencyCode = 'W01' | 'W02' | 'W03' | 'W04' | 'W05' | 'F01' | 'F02' | 'F03';

export const COMPETENCY_SJT_ITEMS: Record<CompetencyCode, SituationalItem[]> = {
  W01: w01Items as SituationalItem[],
  W02: w02Items as SituationalItem[],
  W03: w03Items as SituationalItem[],
  W04: w04Items as SituationalItem[],
  W05: w05Items as SituationalItem[],
  F01: f01Items as SituationalItem[],
  F02: f02Items as SituationalItem[],
  F03: f03Items as SituationalItem[],
};

export interface CompetencyModuleReport {
  moduleCode: CompetencyCode;
  name: string;
  tag: string;
  scale5: number;
  normalized100: number;
  summary: string;
  recommendation: string;
}

export function scoreCompetencyModule(
  moduleCode: CompetencyCode,
  answers: Record<string, number>
): CompetencyModuleReport | null {
  const items = COMPETENCY_SJT_ITEMS[moduleCode];
  const res = scoreSituational(items, answers, `${moduleCode.toLowerCase()}_`);
  if (!res) return null;
  const scale5 = res.overallScale5;
  const normalized100 = Math.round(((scale5 - 1) / 4) * 100);
  const levelKey: 'low' | 'medium' | 'high' =
    normalized100 <= 35 ? 'low' : normalized100 <= 65 ? 'medium' : 'high';
  const allCompMeta = {
    ...(competenciesInterpretations as Record<string, any>),
    ...(f03Interpretations as Record<string, any>),
  };
  const meta = allCompMeta[moduleCode];

  return {
    moduleCode,
    name: meta.name,
    tag: meta.tag,
    scale5,
    normalized100,
  };
}

export interface P08FactorResult {
  factor: string;
  name: string;
  scale5: number;
  sten: number;
  descriptor: string;
}

export interface P08ModuleReport {
  moduleCode: 'P08';
  name: string;
  scale5: number;
  factors: P08FactorResult[];
  summary: string;
}

export const P08_16PF_ITEMS: PersonalityLikertItem[] = p08Items as PersonalityLikertItem[];

export function scoreP08Module(
  answers: Record<string, number>
): P08ModuleReport | null {
  const buckets: Record<string, number[]> = {};
  let answered = 0;

  for (const item of P08_16PF_ITEMS) {
    const raw = answers[`p08_${item.id}`];
    if (typeof raw !== 'number' || raw < 1 || raw > 5) continue;
    const val = item.reverse ? reverseLikert5(raw) : raw;
    if (!buckets[item.dimension]) buckets[item.dimension] = [];
    buckets[item.dimension].push(val);
    answered += 1;
  }

  if (answered === 0) return null;

  const factors: P08FactorResult[] = [];
  let sumScale = 0;

  Object.entries(p08Interpretations as Record<string, any>).forEach(([code, meta]) => {
    const vals = buckets[code] || [];
    const avg = vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : 3.0;
    const scale5 = Number(avg.toFixed(1));
    const sten = Math.min(10, Math.max(1, Math.round(1 + ((scale5 - 1) / 4) * 9)));
    const levelKey = sten <= 3 ? 'low' : sten <= 7 ? 'medium' : 'high';
    sumScale += scale5;
    factors.push({
      factor: code,
      name: meta.name,
      scale5,
      sten,
      descriptor: meta[levelKey],
    });
  });

  const overall = Number((sumScale / factors.length).toFixed(1));
  const topFactors = [...factors]
    .sort((a, b) => b.sten - a.sten)
    .slice(0, 3)
    .map((f) => `${f.name} (Sten ${f.sten})`)
    .join(', ');

  return {
    moduleCode: 'P08',
    name: '16 Factores de Personalidad (IPIP-16PF)',
    scale5: overall,
    factors,
    summary: `Perfil de 16 factores en escala Sten (1–10). Rasgos más altos: ${topFactors}.`,
  };
}
