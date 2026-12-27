import React, { useState } from 'react';
import { Orbit } from 'lucide-react';
import { SPHERE_3D_IMAGE } from '../data/infinityData';
import { AssessmentFamily } from '../types/infinity';
import { AnimatedBrandIcon, BrandIconName } from './AnimatedBrandIcon';

interface BrandMarkProps {
  variant?: 'light' | 'dark' | 'mono';
  width?: number;
  height?: number;
  className?: string;
  animated?: boolean;
}

const INFINITY_LOOP_PATH =
  'M26 14C16.0589 14 8 20.268 8 28C8 35.732 16.0589 42 26 42C36 42 42 32 48 28C54 24 60 14 70 14C79.9411 14 88 20.268 88 28C88 35.732 79.9411 42 70 42C60 42 54 32 48 28C42 24 36 14 26 14Z';

export const BrandMark: React.FC<BrandMarkProps> = ({
  width = 38,
  height = 22,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{ perspective: '400px' }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 96 56"
        fill="none"
        aria-hidden="true"
        className="drop-shadow-[0_0_14px_rgba(56,189,248,0.55)] animate-[float3d_5s_ease-in-out_infinite] motion-reduce:animate-none"
      >
        <defs>
          <linearGradient id="inf3d-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="38%" stopColor="#a78bfa" />
            <stop offset="70%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="inf3d-spec" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
            <stop offset="55%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(15,23,42,0.5)" />
          </linearGradient>
          <radialGradient id="inf3d-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
            <stop offset="45%" stopColor="rgba(56,189,248,0.55)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </radialGradient>
        </defs>

        {/* Sombra de profundidad 3D */}
        <path
          d={INFINITY_LOOP_PATH}
          stroke="rgba(15,23,42,0.75)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Cuerpo metálico/luminoso */}
        <path
          d={INFINITY_LOOP_PATH}
          stroke="url(#inf3d-body)"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Reflejo especular 3D */}
        <path
          d={INFINITY_LOOP_PATH}
          stroke="url(#inf3d-spec)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Destello central */}
        <circle cx="48" cy="28" r="9" fill="url(#inf3d-core)" />
        {/* Pulso luminoso recorriendo la cinta */}
        <path
          d={INFINITY_LOOP_PATH}
          pathLength={100}
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeDasharray="10 90"
          opacity="0.85"
          className="anim-infinity-node-a"
        />
      </svg>
    </span>
  );
};

interface Sphere3DEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

export const Sphere3DEmblem: React.FC<Sphere3DEmblemProps> = ({
  size = 'md',
  animated = false,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'sm'
      ? 'w-14 h-14 rounded-md'
      : size === 'lg'
        ? 'w-44 h-44 sm:w-52 sm:h-52 rounded-full'
        : 'w-20 h-20 rounded-lg';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${
        size === 'lg' ? 'p-4' : ''
      } ${className}`}
    >
      {animated && size === 'lg' && (
        <>
          <div
            className="absolute inset-0 rounded-full border border-luminous-teal/40 anim-orbit"
            aria-hidden="true"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-luminous-teal absolute -top-1.5 left-1/2 -translate-x-1/2" />
          </div>
          <div
            className="absolute inset-2.5 rounded-full border border-link/40 anim-orbit-reverse"
            aria-hidden="true"
          >
            <span className="w-2 h-2 rounded-full bg-link absolute -bottom-1 left-1/2 -translate-x-1/2" />
          </div>
        </>
      )}
      {imgError ? (
        <div
          className={`${dims} bg-night-navy border border-luminous-teal/40 flex items-center justify-center text-luminous-teal`}
        >
          <Orbit className="w-1/2 h-1/2" />
        </div>
      ) : (
        <img
          src={SPHERE_3D_IMAGE}
          alt="Isotipo tridimensional de Infinity Talent: infinito metálico y cristal en esfera digital con anillos orbitales"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`${dims} object-cover border border-luminous-teal/35 ${
            animated ? 'anim-float' : ''
          }`}
        />
      )}
    </div>
  );
};


interface ModuleIcon3DProps {
  id: string;
  family: AssessmentFamily;
  restricted?: boolean;
  animated?: boolean;
}

const VALID_MODULE_ICONS: BrandIconName[] = [
  'P01',
  'P02',
  'P03',
  'P04',
  'P05',
  'P06',
  'P07',
  'C01',
  'C02',
  'C03',
  'C04',
  'C05',
  'W01',
  'W02',
  'W03',
  'W04',
  'W05',
  'F01',
  'F02',
];

export const ModuleIcon3D: React.FC<ModuleIcon3DProps> = ({
  id,
  family,
  restricted = false,
  animated = true,
}) => {
  const iconName: BrandIconName = VALID_MODULE_ICONS.includes(id as BrandIconName)
    ? (id as BrandIconName)
    : family === 'Future Skills'
      ? 'future'
      : 'assess';

  const tone = restricted
    ? 'slate'
    : family === 'Future Skills'
      ? 'violet'
      : undefined;

  return (
    <AnimatedBrandIcon
      name={iconName}
      tone={tone}
      size="lg"
      surface="light"
      restricted={restricted}
      animated={animated}
    />
  );
};
