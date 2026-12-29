import discItems from '../data/items/libre-disc-28.json';
import discInterpretations from '../data/interpretations/disc-interpretations.json';

export type DiscDimension = 'D' | 'I' | 'S' | 'C';

export interface DiscItem {
  id: number;
  dimension: DiscDimension;
  text: string;
}

export interface DiscDimensionResult {
  dimension: DiscDimension;
  label: string;
  scale5: number;
  normalized100: number;
  answeredCount: number;
  levelKey: 'low' | 'medium' | 'high';
  summary: string;
  strength: string;
  development: string;
}

export interface DiscScoreReport {
  dimensions: Record<DiscDimension, DiscDimensionResult>;
  overallScale5: number;
  dominantStyle: DiscDimension;
  referenceTag: string;
  answeredCount: number;
}

const DISC_LABELS: Record<DiscDimension, string> = {
  D: 'Dominio',
  I: 'Influencia',
  S: 'Estabilidad',
  C: 'Cumplimiento',
};

export const LIBRE_DISC_ITEMS: DiscItem[] = discItems as DiscItem[];

export function scoreDiscAnswers(
  answers: Record<string, number>
): DiscScoreReport | null {
  const buckets: Record<DiscDimension, number[]> = {
    D: [],
    I: [],
    S: [],
    C: [],
  };

  let totalAnswered = 0;

  for (const item of LIBRE_DISC_ITEMS) {
    const key = `disc_${item.id}`;
    const raw = answers[key];
    if (typeof raw !== 'number' || raw < 1 || raw > 5) continue;
    buckets[item.dimension].push(raw);
    totalAnswered += 1;
  }

  if (totalAnswered === 0) return null;

  const dimensions = {} as Record<DiscDimension, DiscDimensionResult>;
  let sumScale5 = 0;
  let activeDims = 0;
  let dominantStyle: DiscDimension = 'D';
  let highest = -1;

  (['D', 'I', 'S', 'C'] as DiscDimension[]).forEach((dim) => {
    const vals = buckets[dim];
    const avg =
      vals.length > 0
        ? vals.reduce((acc, v) => acc + v, 0) / vals.length
        : 3.0;
    const scale5 = Number(avg.toFixed(1));
    const normalized100 = Math.round(((scale5 - 1) / 4) * 100);
    const levelKey: 'low' | 'medium' | 'high' =
      normalized100 <= 35 ? 'low' : normalized100 <= 65 ? 'medium' : 'high';
    const interp = (discInterpretations as Record<string, any>)[dim][levelKey];

    dimensions[dim] = {
      dimension: dim,
      label: DISC_LABELS[dim],
      scale5,
      normalized100,
      answeredCount: vals.length,
      levelKey,
      summary: interp.summary,
      strength: interp.strength,
      development: interp.development,
    };
    if (vals.length > 0) {
      sumScale5 += scale5;
      activeDims += 1;
      if (scale5 > highest) {
        highest = scale5;
        dominantStyle = dim;
      }
    }
  });

  const overallScale5 =
    activeDims > 0 ? Number((sumScale5 / activeDims).toFixed(1)) : 3.0;

  return {
    dimensions,
    overallScale5,
    dominantStyle,
    referenceTag: (discInterpretations as Record<string, any>).referenceTag || 'Referencia experimental / formativa',
    answeredCount: totalAnswered,
  };
}
