import React, { useState } from 'react';
import { Brain, Compass, ShieldCheck, Sparkles } from 'lucide-react';

type MatrixCategory =
  | 'Todas'
  | 'Capacidad cognitiva'
  | 'Personalidad y conducta'
  | 'Habilidades y valores';

type MatrixLevel =
  | 'Todos'
  | 'Puestos operativos'
  | 'Puestos mandos medios'
  | 'Puestos gerenciales';

interface EquivalencyRow {
  classic: string;
  category: Exclude<MatrixCategory, 'Todas'>;
  primaryCodes: string[];
  extraCodes?: string[];
  summary: string;
  coveragePct: number;
  levels: Exclude<MatrixLevel, 'Todos'>[];
}

const EQUIVALENCY_ROWS: EquivalencyRow[] = [
  {
    classic: 'Barsit',
    category: 'Capacidad cognitiva',
    primaryCodes: ['C04'],
    extraCodes: ['C03'],
    summary:
      'Inteligencia básica y comprensión general → Razonamiento verbal (C04) y Razonamiento numérico (C03).',
    coveragePct: 92,
    levels: ['Puestos operativos'],
  },
  {
    classic: 'Raven',
    category: 'Capacidad cognitiva',
    primaryCodes: ['C01', 'C02'],
    summary:
      'Razonamiento abstracto y de patrones → Razonamiento espacial y de diagramas (C01) y Razonamiento lógico (C02).',
    coveragePct: 96,
    levels: ['Puestos operativos', 'Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: 'Terman-Merrill',
    category: 'Capacidad cognitiva',
    primaryCodes: ['C02', 'C03', 'C04'],
    summary:
      'Capacidad intelectual amplia → Razonamiento lógico (C02), numérico (C03) y verbal (C04).',
    coveragePct: 98,
    levels: ['Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: 'Wonderlic',
    category: 'Capacidad cognitiva',
    primaryCodes: ['C02', 'C03', 'C04'],
    extraCodes: ['F01'],
    summary:
      'Aprendizaje rápido y resolución bajo tiempo → Batería cognitiva ágil (C02–C04) + Adaptabilidad y aprendizaje (F01).',
    coveragePct: 94,
    levels: ['Puestos operativos', 'Puestos mandos medios'],
  },
  {
    classic: 'Cleaver (DISC)',
    category: 'Personalidad y conducta',
    primaryCodes: ['P02'],
    summary:
      'Estilo de comportamiento cotidiano → Estilos de comportamiento (P02).',
    coveragePct: 95,
    levels: ['Puestos operativos', 'Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: '16PF',
    category: 'Personalidad y conducta',
    primaryCodes: ['P08'],
    summary:
      '16 rasgos de personalidad laboral → 16 Factores de Personalidad — IPIP-16PF (P08).',
    coveragePct: 97,
    levels: ['Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: 'Big Five',
    category: 'Personalidad y conducta',
    primaryCodes: ['P01'],
    summary:
      '5 grandes rasgos de personalidad → Personalidad — IPIP Big Five (P01).',
    coveragePct: 98,
    levels: ['Puestos operativos', 'Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: 'Kostick',
    category: 'Personalidad y conducta',
    primaryCodes: ['P07'],
    summary:
      'Roles, intereses y motivadores laborales → Motivadores laborales y anclas de carrera (P07).',
    coveragePct: 90,
    levels: ['Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: 'Toulouse-Piéron',
    category: 'Habilidades y valores',
    primaryCodes: ['C05'],
    summary:
      'Atención sostenida y precisión → Atención al detalle (C05).',
    coveragePct: 95,
    levels: ['Puestos operativos'],
  },
  {
    classic: 'Integridad',
    category: 'Habilidades y valores',
    primaryCodes: ['P03'],
    extraCodes: ['P06'],
    summary:
      'Riesgo de conductas indebidas y ética → Valores laborales (P03) + Conductas bajo presión (P06).',
    coveragePct: 93,
    levels: ['Puestos operativos', 'Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: 'Moss',
    category: 'Habilidades y valores',
    primaryCodes: ['W01'],
    extraCodes: ['W03'],
    summary:
      'Criterio de supervisión y manejo de personal → Liderazgo y supervisión (W01) + Toma de decisiones (W03).',
    coveragePct: 94,
    levels: ['Puestos mandos medios', 'Puestos gerenciales'],
  },
  {
    classic: 'Zavic',
    category: 'Habilidades y valores',
    primaryCodes: ['P03', 'P07'],
    summary:
      'Valores, ética e intereses personales → Valores laborales (P03) y Motivadores laborales (P07).',
    coveragePct: 92,
    levels: ['Puestos mandos medios', 'Puestos gerenciales'],
  },
];

const EXCLUSIVE_MODULES = [
  'P04',
  'P05',
  'P06',
  'W02',
  'W03',
  'W04',
  'W05',
  'F01',
  'F02',
  'F03',
];

const ALL_LEVELS: Exclude<MatrixLevel, 'Todos'>[] = [
  'Puestos operativos',
  'Puestos mandos medios',
  'Puestos gerenciales',
];

interface PsychometricEquivalencyMatrixProps {
  onSelectModuleCode?: (code: string) => void;
}

export const PsychometricEquivalencyMatrix: React.FC<
  PsychometricEquivalencyMatrixProps
> = ({ onSelectModuleCode }) => {
  const [selectedLevel, setSelectedLevel] = useState<MatrixLevel>('Todos');
  const [selectedCategory, setSelectedCategory] =
    useState<MatrixCategory>('Todas');

  const visibleRows = EQUIVALENCY_ROWS.filter(
    (r) => selectedCategory === 'Todas' || r.category === selectedCategory
  );

  const categoryTheme = (cat: Exclude<MatrixCategory, 'Todas'>) => {
    if (cat === 'Capacidad cognitiva') {
      return {
        borderL: 'border-l-cyan-400',
        cube: 'bg-[radial-gradient(circle_at_30%_30%,#67e8f9,#0891b2_70%,#083344)] text-white',
        badge:
          'from-cyan-400 via-sky-500 to-blue-600 border-cyan-300/60 text-white',
        bar: 'from-cyan-400 to-blue-500',
        Icon: Brain,
      };
    }
    if (cat === 'Personalidad y conducta') {
      return {
        borderL: 'border-l-violet-400',
        cube: 'bg-[radial-gradient(circle_at_30%_30%,#e879f9,#7c3aed_70%,#2e1065)] text-white',
        badge:
          'from-violet-500 via-purple-600 to-indigo-700 border-violet-300/60 text-white',
        bar: 'from-violet-400 to-fuchsia-500',
        Icon: Compass,
      };
    }
    return {
      borderL: 'border-l-teal-400',
      cube: 'bg-[radial-gradient(circle_at_30%_30%,#5eead4,#0d9488_70%,#042f2e)] text-white',
      badge:
        'from-teal-400 via-emerald-500 to-teal-700 border-teal-300/60 text-white',
      bar: 'from-teal-400 to-emerald-500',
      Icon: ShieldCheck,
    };
  };

  return (
    <section
      aria-labelledby="heading-equivalencias"
      className="rounded-3xl bg-[#0b1323]/80 backdrop-blur-xl border border-white/10 p-6 md:p-8 relative overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.08)] flex flex-col gap-6"
    >
      {/* Orbes de fondo muy sutiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 -z-10 overflow-hidden"
      >
        <div className="absolute -top-12 -left-12 w-72 h-72 rounded-full bg-teal-500/15 blur-3xl animate-[floatSlow_9s_ease-in-out_infinite] motion-reduce:animate-none" />
        <div className="absolute top-1/2 -right-12 w-80 h-80 rounded-full bg-cyan-500/12 blur-3xl animate-[floatSlow_11s_ease-in-out_infinite_1s] motion-reduce:animate-none" />
        <div className="absolute -bottom-16 left-1/3 w-72 h-72 rounded-full bg-violet-500/12 blur-3xl animate-[floatSlow_10s_ease-in-out_infinite_2s] motion-reduce:animate-none" />
      </div>

      {/* Encabezado */}
      <div className="flex flex-col gap-3">
        <h2
          id="heading-equivalencias"
          className="font-serif text-2xl sm:text-3xl font-normal text-white"
        >
          Guía rápida:{' '}
          <span className="bg-gradient-to-r from-white via-cyan-200 to-teal-300 bg-clip-text text-transparent font-semibold">
            Equivalencias con pruebas clásicas
          </span>
        </h2>
        <p className="font-body text-sm text-slate-300 max-w-3xl leading-6">
          Identifica al instante qué módulo propio de Infinity Talent (sin costos de licenciamiento) equivale a los instrumentos psicométricos más conocidos del mercado y para qué nivel de puesto se recomienda.
        </p>

        {/* 3 mini indicadores animados */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {[
            {
              label: '12 pruebas clásicas mapeadas',
              pct: 100,
              bar: 'from-cyan-400 to-sky-500',
              text: 'text-cyan-300',
            },
            {
              label: '21 módulos propios disponibles',
              pct: 100,
              bar: 'from-teal-400 to-emerald-500',
              text: 'text-teal-300',
            },
            {
              label: '3 niveles de puesto cubiertos',
              pct: 100,
              bar: 'from-violet-400 to-fuchsia-500',
              text: 'text-violet-300',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white/[0.03] border border-white/10 rounded-xl px-3.5 py-2.5 flex flex-col gap-1.5"
            >
              <span className={`font-label text-xs font-semibold ${kpi.text}`}>
                {kpi.label}
              </span>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${kpi.bar} transition-all duration-700`}
                  style={{ width: `${kpi.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filtros interactivos */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-2 border-t border-white/10">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-label uppercase tracking-wider text-slate-400 mr-1">
            Nivel:
          </span>
          {(
            [
              'Todos',
              'Puestos operativos',
              'Puestos mandos medios',
              'Puestos gerenciales',
            ] as MatrixLevel[]
          ).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-full text-xs font-label font-semibold border transition-all cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-teal-500/20 border-teal-300/60 text-teal-200 shadow-[0_0_14px_rgba(45,212,191,0.3)]'
                  : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-label uppercase tracking-wider text-slate-400 mr-1">
            Categoría:
          </span>
          {(
            [
              'Todas',
              'Capacidad cognitiva',
              'Personalidad y conducta',
              'Habilidades y valores',
            ] as MatrixCategory[]
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-label font-semibold border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-cyan-500/20 border-cyan-300/60 text-cyan-200 shadow-[0_0_14px_rgba(6,182,212,0.3)]'
                  : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 12 tarjetas/filas interactivas en 3D */}
      <div className="flex flex-col gap-2.5">
        <div className="hidden lg:grid lg:grid-cols-12 gap-4 px-4 pb-2 border-b border-white/10 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          <div className="lg:col-span-3">Prueba clásica (referencia)</div>
          <div className="lg:col-span-3 text-cyan-300/90">Código de prueba Infinity Talent</div>
          <div className="lg:col-span-4">Qué mide y equivalencia</div>
          <div className="lg:col-span-2">Nivel recomendado</div>
        </div>
        {visibleRows.map((row) => {
          const theme = categoryTheme(row.category);
          const matchesLevel =
            selectedLevel === 'Todos' || row.levels.includes(selectedLevel);
          return (
            <article
              key={row.classic}
              className={`rounded-2xl bg-[#070b14]/75 border border-white/10 border-l-4 ${theme.borderL} p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center transition-all duration-300 ${
                matchesLevel
                  ? 'opacity-100 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)]'
                  : 'opacity-35 scale-[0.99]'
              }`}
            >
              {/* Ícono 3D + Prueba clásica */}
              <div className="lg:col-span-3 flex items-center gap-3 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl ${theme.cube} shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_6px_14px_rgba(0,0,0,0.45)] flex items-center justify-center shrink-0 animate-[floatSlow_3.5s_ease-in-out_infinite] motion-reduce:animate-none`}
                >
                  <theme.Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-title text-sm sm:text-base font-bold text-white truncate">
                    {row.classic}
                  </h3>
                  <span className="font-body text-[11px] text-slate-400 block truncate">
                    {row.category}
                  </span>
                </div>
              </div>

              {/* Códigos 3D Infinity Talent */}
              <div className="lg:col-span-3 flex flex-wrap items-center gap-2">
                {row.primaryCodes.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onSelectModuleCode?.(code)}
                    title={`Ir a ficha del módulo ${code}`}
                    className={`group relative overflow-hidden rounded-xl px-3 py-1.5 font-code text-xs font-bold tracking-wide bg-gradient-to-br ${theme.badge} border shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_6px_14px_rgba(0,0,0,0.45)] hover:scale-110 hover:-rotate-2 transition-transform duration-200 cursor-pointer`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                    />
                    <span className="relative z-10">{code}</span>
                  </button>
                ))}
                {row.extraCodes?.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onSelectModuleCode?.(code)}
                    title={`Módulo complementario ${code}`}
                    className="rounded-lg px-2 py-1 font-code text-[11px] font-semibold bg-white/5 border border-white/15 text-slate-200 hover:border-teal-400/50 hover:text-white transition-colors cursor-pointer"
                  >
                    + {code}
                  </button>
                ))}
              </div>

              {/* Qué mide y equivalente + barra de cobertura */}
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <p className="font-body text-xs text-slate-200 leading-5">
                  {row.summary}
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
                      style={{ width: `${row.coveragePct}%` }}
                    />
                  </div>
                  <span className="font-code text-[10px] text-slate-400 tabular-nums">
                    {row.coveragePct}%
                  </span>
                </div>
              </div>

              {/* 3 niveles recomendados */}
              <div className="lg:col-span-2 flex flex-col gap-1">
                {ALL_LEVELS.map((lvl) => {
                  const active = row.levels.includes(lvl);
                  return (
                    <span
                      key={lvl}
                      className={`inline-flex items-center gap-1.5 text-[11px] ${
                        active ? 'text-slate-100 font-medium' : 'text-slate-500/60'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          active
                            ? 'bg-teal-400 shadow-[0_0_8px_#2dd4bf] animate-pulse motion-reduce:animate-none'
                            : 'bg-slate-700'
                        }`}
                      />
                      <span className="truncate">{lvl}</span>
                    </span>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      {/* Pie ejecutivo: módulos exclusivos Infinity Talent */}
      <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-label font-semibold text-teal-200">
          <Sparkles className="w-4 h-4 text-teal-300 shrink-0" />
          <span>Además, módulos exclusivos Infinity Talent (sin equivalente clásico):</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {EXCLUSIVE_MODULES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => onSelectModuleCode?.(code)}
              className="px-2.5 py-1 rounded-lg font-code text-xs font-bold bg-teal-500/15 border border-teal-400/35 text-teal-200 hover:bg-teal-500/25 hover:scale-105 transition-all cursor-pointer"
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
