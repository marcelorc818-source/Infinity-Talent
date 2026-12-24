import React from 'react';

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
  fontSize = 14,
  ariaLabel,
}) => {
  const cx = 280;
  const cy = 186;
  const r = 88;
  const count = labels.length;
  const angles = labels.map((_, i) => -Math.PI / 2 + (i * 2 * Math.PI) / count);

  const polygonPoints = (vals: number[]) =>
    angles
      .map((a, i) => {
        const raw = vals[i] ?? 0;
        const vr = (r * Math.min(max, Math.max(0, raw))) / max;
        return `${(cx + vr * Math.cos(a)).toFixed(1)},${(cy + vr * Math.sin(a)).toFixed(1)}`;
      })
      .join(' ');

  const lineHeight = Math.round(fontSize * 1.25);

  return (
    <svg
      viewBox="0 0 560 372"
      className="w-full max-w-[540px] h-auto overflow-visible"
      role="img"
      aria-label={ariaLabel}
    >
      {[1, 2, 3, 4, 5].map((lvl) => {
        const lr = (r * lvl) / 5;
        const pts = angles
          .map((a) => `${(cx + lr * Math.cos(a)).toFixed(1)},${(cy + lr * Math.sin(a)).toFixed(1)}`)
          .join(' ');
        return (
          <g key={lvl}>
            <polygon
              points={pts}
              fill={lvl === 5 ? '#F8FAFC' : 'none'}
              fillOpacity={lvl === 5 ? 0.55 : 0}
              stroke={lvl === 5 ? '#CBD5E1' : '#E2E8F0'}
              strokeWidth="1"
            />
            <text
              x={cx + 5}
              y={cy - lr + 4}
              fill="#64748B"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Source Code Pro, monospace"
            >
              {lvl}
            </text>
          </g>
        );
      })}
      {angles.map((a, idx) => (
        <line
          key={idx}
          x1={cx}
          y1={cy}
          x2={cx + r * Math.cos(a)}
          y2={cy + r * Math.sin(a)}
          stroke="#E2E8F0"
          strokeWidth="1"
        />
      ))}

      {/* Secondary area (Expected reference) rendered first so primary stands crisply on top */}
      {secondaryValues && (
        <>
          <polygon
            points={polygonPoints(secondaryValues)}
            fill="#2563EB"
            fillOpacity="0.11"
            stroke="#2563EB"
            strokeWidth="2.2"
            strokeDasharray="6 4"
          />
          {angles.map((a, i) => {
            const raw = secondaryValues[i] ?? 0;
            const vr = (r * Math.min(max, Math.max(0, raw))) / max;
            return (
              <circle
                key={`pt2-${i}`}
                cx={cx + vr * Math.cos(a)}
                cy={cy + vr * Math.sin(a)}
                r="3.5"
                fill="#FFFFFF"
                stroke="#2563EB"
                strokeWidth="2"
              />
            );
          })}
        </>
      )}

      {/* Primary area (Observed current result) */}
      <polygon
        points={polygonPoints(primaryValues)}
        fill="#0F766E"
        fillOpacity="0.22"
        stroke="#0F766E"
        strokeWidth="2.6"
      />
      {angles.map((a, i) => {
        const raw = primaryValues[i] ?? 0;
        const vr = (r * Math.min(max, Math.max(0, raw))) / max;
        return (
          <circle
            key={`pt-${i}`}
            cx={cx + vr * Math.cos(a)}
            cy={cy + vr * Math.sin(a)}
            r={raw > 0 ? '4.2' : '3'}
            fill={raw > 0 ? '#0F766E' : '#94A3B8'}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        );
      })}

      {labels.map((lbl, i) => {
        const a = angles[i];
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const lines = wrapRadarLabel(lbl, 15);
        const anchor = cos > 0.2 ? 'start' : cos < -0.2 ? 'end' : 'middle';
        const radialOffset = Math.abs(sin) > 0.75 ? 22 : 20;
        const lx = cx + (r + radialOffset) * cos;
        let baseY = cy + (r + radialOffset) * sin;

        if (sin < -0.75) {
          baseY = cy - r - 18 - (lines.length - 1) * lineHeight;
        } else if (sin > 0.75) {
          baseY = cy + r + 24;
        } else {
          baseY = baseY - ((lines.length - 1) * lineHeight) / 2 + 4;
        }

        return (
          <text
            key={lbl + i}
            x={lx}
            y={baseY}
            textAnchor={anchor}
            fill="#0B172B"
            fontSize={fontSize}
            fontWeight="600"
            fontFamily="Instrument Sans, sans-serif"
          >
            {lines.map((line, lineIdx) => (
              <tspan key={lineIdx} x={lx} dy={lineIdx === 0 ? 0 : lineHeight}>
                {line}
              </tspan>
            ))}
          </text>
        );
      })}
    </svg>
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
