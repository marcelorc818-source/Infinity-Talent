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
  variant = 'light',
  width = 36,
  height = 22,
  className = '',
  animated = false,
}) => {
  const strokeMain = variant === 'dark' ? '#FFFFFF' : '#0B172B';
  const strokeAccent =
    variant === 'mono' ? '#0B172B' : variant === 'dark' ? '#2DD4BF' : '#0F766E';
  const nodeLeft =
    variant === 'mono' ? '#0B172B' : variant === 'dark' ? '#2DD4BF' : '#0F766E';
  const nodeRight =
    variant === 'mono' ? '#0B172B' : '#2DD4BF';

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 96 56"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={INFINITY_LOOP_PATH}
        stroke={strokeMain}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {variant !== 'mono' && (
        <path
          d="M48 28C42 24 36 14 26 14"
          stroke={strokeAccent}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
      )}
      <circle cx="26" cy="28" r="4.5" fill={nodeLeft} />
      <circle cx="70" cy="28" r="4.5" fill={nodeRight} />

      {animated && variant !== 'mono' && (
        <>
          {/* Turquoise luminous pulse node (#2DD4BF) */}
          <path
            d={INFINITY_LOOP_PATH}
            pathLength={100}
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="12.5"
            strokeLinecap="round"
            strokeDasharray="0.1 99.9"
            opacity="0.34"
            className="anim-infinity-node-a"
          />
          <path
            d={INFINITY_LOOP_PATH}
            pathLength={100}
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray="0.1 99.9"
            className="anim-infinity-node-a"
          />
          {/* Blue luminous pulse node (#60A5FA) */}
          <path
            d={INFINITY_LOOP_PATH}
            pathLength={100}
            fill="none"
            stroke="#60A5FA"
            strokeWidth="12.5"
            strokeLinecap="round"
            strokeDasharray="0.1 99.9"
            opacity="0.32"
            className="anim-infinity-node-b"
          />
          <path
            d={INFINITY_LOOP_PATH}
            pathLength={100}
            fill="none"
            stroke="#60A5FA"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray="0.1 99.9"
            className="anim-infinity-node-b"
          />
        </>
      )}
    </svg>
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
