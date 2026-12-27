import bigFiveItems from '../data/items/ipip-big5-50.json';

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
    dimensions[dim] = {
      dimension: dim,
      label: DIMENSION_LABELS[dim],
      scale5,
      normalized100,
      answeredCount: vals.length,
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
