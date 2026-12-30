import React, { useEffect, useState } from 'react';

interface RadarChartProps {
  labels: string[];
  primaryValues: number[];
  secondaryValues?: number[];
  max?: number;
  fontSize?: number;
  ariaLabel: string;
}

function wrapRadarLabel(label: string, maxChars = 14): string[] {
  const words = label.trim().split(/\s+/);
  if (label.length <= maxChars || words.length === 1) {
    return [label];
  }
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  // Keep max 2 balanced lines
  if (lines.length > 2) {
    return [lines[0], lines.slice(1).join(' ')];
  }
  return lines;
}

export const RadarChart: React.FC<RadarChartProps> = ({
  labels,
  primaryValues,
  secondaryValues,
  max = 5,
  fontSize = 13,
  ariaLabel,
}) => {
  const [progress, setProgress] = useState(1);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setProgress(1);
      return;
    }
    setProgress(0);
    const start = performance.now();
    const duration = 800;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [primaryValues]);

  const cx = 300;
  const cy = 205;
  const r = 94;
  const count = labels.length;
  const angles = labels.map((_, i) => -Math.PI / 2 + (i * 2 * Math.PI) / count);

  const polygonPoints = (vals: number[], scaleFactor = 1) =>
    angles
      .map((a, i) => {
        const raw = (vals[i] ?? 0) * scaleFactor;
        const vr = (r * Math.min(max, Math.max(0, raw))) / max;
        return `${(cx + vr * Math.cos(a)).toFixed(1)},${(cy + vr * Math.sin(a)).toFixed(1)}`;
      })
      .join(' ');

  const lineHeight = Math.round(fontSize * 1.25);

  return (
    <div className="relative w-full max-w-[580px] mx-auto radar-print-wrap">
      {/* Leyenda superior con chips limpios */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-3">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2dd4bf]/15 border border-[#2dd4bf]/30 font-sans text-xs font-medium text-[#2dd4bf]">
          <span className="w-2 h-2 rounded-full bg-[#2dd4bf]" />
          Resultado actual
        </span>
        {secondaryValues && (
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#60a5fa]/15 border border-[#60a5fa]/30 font-sans text-xs font-medium text-[#93c5fd]">
            <span className="w-3 border-t-2 border-dashed border-[#60a5fa]" />
            Referencia esperada del puesto
          </span>
        )}
      </div>

      <svg
        viewBox="0 0 600 410"
        className="w-full h-auto overflow-visible transition-transform duration-500 hover:[transform:perspective(900px)_rotateX(2deg)_rotateY(-2deg)]"
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <radialGradient id="radar-teal-radial" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(45, 212, 191, 0.25)" />
            <stop offset="100%" stopColor="rgba(6, 182, 212, 0.08)" />
          </radialGradient>
          <radialGradient id="radar-node-teal" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#0f766e" />
          </radialGradient>
          <radialGradient id="radar-node-amber" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </radialGradient>
          <filter id="radar-depth" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="rgba(0,0,0,0.45)" />
          </filter>
          <filter id="radar-glow-teal" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="rgba(45,212,191,0.55)" />
          </filter>
          <filter id="radar-glow-amber" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="rgba(251,191,36,0.4)" />
          </filter>
        </defs>

        {/* Anillos concéntricos 1 a 5 sin fondo gris opaco */}
        {[1, 2, 3, 4, 5].map((lvl) => {
          const lr = (r * lvl) / 5;
          const pts = angles
            .map((a) => `${(cx + lr * Math.cos(a)).toFixed(1)},${(cy + lr * Math.sin(a)).toFixed(1)}`)
            .join(' ');
          return (
            <g key={lvl}>
              <polygon
                points={pts}
                fill={lvl === 5 ? 'rgba(15, 23, 42, 0.55)' : 'none'}
                stroke="rgba(255, 255, 255, 0.09)"
                strokeWidth="1"
                filter={lvl === 5 ? 'url(#radar-depth)' : undefined}
              />
              <text
                x={cx + 6}
                y={cy - lr + 4}
                fill="#64748b"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="Source Code Pro, monospace"
              >
                {lvl}
              </text>
            </g>
          );
        })}

        {/* Ejes radiales */}
        {angles.map((a, idx) => (
          <line
            key={idx}
            x1={cx}
            y1={cy}
            x2={cx + r * Math.cos(a)}
            y2={cy + r * Math.sin(a)}
            stroke={hoveredIdx === idx ? 'rgba(45, 212, 191, 0.55)' : 'rgba(255, 255, 255, 0.09)'}
            strokeWidth={hoveredIdx === idx ? '1.6' : '1'}
          />
        ))}

        {/* Referencia esperada del puesto (Ámbar / Dorado vibrante) */}
        {secondaryValues && (
          <>
            <polygon
              points={polygonPoints(secondaryValues)}
              fill="rgba(251, 191, 36, 0.08)"
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              filter="url(#radar-glow-amber)"
              className="motion-reduce:animate-none"
              style={{ animation: 'dashPulse 16s linear infinite' }}
            />
            {angles.map((a, i) => {
              const raw = secondaryValues[i] ?? 0;
              const vr = (r * Math.min(max, Math.max(0, raw))) / max;
              return (
                <circle
                  key={`pt2-${i}`}
                  cx={cx + vr * Math.cos(a)}
                  cy={cy + vr * Math.sin(a)}
                  r="4"
                  fill="url(#radar-node-amber)"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
              );
            })}
          </>
        )}

        {/* Resultado actual con gradiente radial luminoso y glow 3D */}
        <polygon
          points={polygonPoints(primaryValues, progress)}
          fill="url(#radar-teal-radial)"
          stroke="#2dd4bf"
          strokeWidth="3"
          filter="url(#radar-glow-teal)"
        />
        {angles.map((a, i) => {
          const raw = (primaryValues[i] ?? 0) * progress;
          const vr = (r * Math.min(max, Math.max(0, raw))) / max;
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={`pt-${i}`}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <circle
                cx={cx + vr * Math.cos(a)}
                cy={cy + vr * Math.sin(a)}
                r={isHovered ? '12' : '9'}
                fill="rgba(45, 212, 191, 0.22)"
                className="animate-pulse motion-reduce:animate-none"
              />
              <circle
                cx={cx + vr * Math.cos(a)}
                cy={cy + vr * Math.sin(a)}
                r={isHovered ? '6' : '4.5'}
                fill="#2dd4bf"
                stroke="#0b0e14"
                strokeWidth="1.5"
              />
            </g>
          );
        })}

        {/* Etiquetas de ejes + micro-badge numérico */}
        {labels.map((lbl, i) => {
          const a = angles[i];
          const cos = Math.cos(a);
          const sin = Math.sin(a);
          const lines = wrapRadarLabel(lbl, 15);
          const anchor = cos > 0.2 ? 'start' : cos < -0.2 ? 'end' : 'middle';
          const radialOffset = Math.abs(sin) > 0.75 ? 28 : 26;
          const lx = cx + (r + radialOffset) * cos;
          let baseY = cy + (r + radialOffset) * sin;

          if (sin < -0.75) {
            baseY = cy - r - 24 - (lines.length - 1) * lineHeight;
          } else if (sin > 0.75) {
            baseY = cy + r + 30;
          } else {
            baseY = baseY - ((lines.length - 1) * lineHeight) / 2 + 4;
          }

          const scoreVal = (primaryValues[i] ?? 0).toFixed(1);

          return (
            <g
              key={lbl + i}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <text
                x={lx}
                y={baseY}
                textAnchor={anchor}
                fill="#e2e8f0"
                fontSize={fontSize}
                fontWeight="500"
                fontFamily="Inter, sans-serif"
                className="radar-axis-label"
              >
                {lines.map((line, lineIdx) => (
                  <tspan key={lineIdx} x={lx} dy={lineIdx === 0 ? 0 : lineHeight}>
                    {line}
                  </tspan>
                ))}
                <tspan
                  x={lx}
                  dy={lineHeight}
                  fill="#2dd4bf"
                  fontSize="11.5"
                  fontFamily="Source Code Pro, monospace"
                >
                  {scoreVal} / {max}
                </tspan>
              </text>
            </g>
          );
        })}
      </svg>

      {/* Tooltip glass oscuro al hacer hover */}
      {hoveredIdx !== null && (
        <div
          role="status"
          className="mt-2 mx-auto w-fit px-4 py-2.5 rounded-xl bg-[#0f172a]/95 border border-white/15 shadow-xl text-xs font-sans text-slate-100 flex flex-wrap items-center gap-4"
        >
          <span className="font-semibold text-white">{labels[hoveredIdx]}</span>
          <span className="text-[#2dd4bf] font-code">
            Actual: {(primaryValues[hoveredIdx] ?? 0).toFixed(1)}
          </span>
          {secondaryValues && (
            <>
              <span className="text-[#93c5fd] font-code">
                Esperado: {(secondaryValues[hoveredIdx] ?? 0).toFixed(1)}
              </span>
              <span className="text-slate-300 font-code">
                Brecha:{' '}
                {((primaryValues[hoveredIdx] ?? 0) - (secondaryValues[hoveredIdx] ?? 0)).toFixed(1)}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

interface ComparisonBarsProps {
  labels: string[];
  goalValues: number[];
  demoValues: number[];
  ariaLabel: string;
}

export const ComparisonBars: React.FC<ComparisonBarsProps> = ({
  labels,
  goalValues,
  demoValues,
  ariaLabel,
}) => {
  const maxW = 190;
  return (
    <svg
      viewBox="0 0 360 228"
      className="w-full h-auto"
      role="img"
      aria-label={ariaLabel}
    >
      {labels.map((lbl, i) => {
        const y = 20 + i * 52;
        const short = lbl.length > 26 ? `${lbl.slice(0, 25)}…` : lbl;
        const gVal = goalValues[i] ?? 4.0;
        const dVal = demoValues[i] ?? 3.8;
        const gW = (gVal / 5) * maxW;
        const dW = (dVal / 5) * maxW;
        return (
          <g key={lbl + i}>
            <text
              x="8"
              y={y}
              fill="#0B172B"
              fontSize="12"
              fontWeight="600"
              fontFamily="Instrument Sans, sans-serif"
            >
              {short}
            </text>
            <rect x="8" y={y + 8} width={gW} height="9" rx="4" fill="#0F766E" />
            <text
              x={14 + gW}
              y={y + 16}
              fill="#0F766E"
              fontSize="11"
              fontFamily="Source Code Pro, monospace"
            >
              {gVal.toFixed(1)}
            </text>
            <rect x="8" y={y + 21} width={dW} height="9" rx="4" fill="#2563EB" />
            <text
              x={14 + dW}
              y={y + 29}
              fill="#2563EB"
              fontSize="11"
              fontFamily="Source Code Pro, monospace"
            >
              {dVal.toFixed(1)}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

interface QrCodeSvgProps {
  value: string;
}

/** Deterministic SVG QR-style visual mark for demo invitation codes */
export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({ value }) => {
  const size = 9;
  const seed = value.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 3), 17);
  const cells: React.ReactElement[] = [];

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inCorner =
        (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
      if (inCorner) continue;
      const hash = ((seed * (r + 11) * (c + 7)) ^ (r * 31 + c * 17)) % 5;
      if (hash < 2) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={8 + c * 8}
            y={8 + r * 8}
            width="6.5"
            height="6.5"
            rx="1"
            fill="#0B172B"
          />
        );
      }
    }
  }

  return (
    <svg
      width="88"
      height="88"
      viewBox="0 0 88 88"
      role="img"
      aria-label={`Código QR ilustrativo para ${value}`}
      className="rounded-md bg-white p-1 border border-outline-subtle"
    >
      <rect x="6" y="6" width="22" height="22" rx="3" fill="none" stroke="#0B172B" strokeWidth="3.5" />
      <rect x="12" y="12" width="10" height="10" rx="1" fill="#0F766E" />
      <rect x="60" y="6" width="22" height="22" rx="3" fill="none" stroke="#0B172B" strokeWidth="3.5" />
      <rect x="66" y="12" width="10" height="10" rx="1" fill="#0B172B" />
      <rect x="6" y="60" width="22" height="22" rx="3" fill="none" stroke="#0B172B" strokeWidth="3.5" />
      <rect x="12" y="66" width="10" height="10" rx="1" fill="#0B172B" />
      {cells}
    </svg>
  );
};
