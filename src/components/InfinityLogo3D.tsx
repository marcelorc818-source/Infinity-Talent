import React from 'react';

interface InfinityLogo3DProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { img: 'w-10 h-10 md:w-11 md:h-11', text: 'text-lg md:text-xl', motto: 'HUMAN POTENTIAL' },
  md: { img: 'w-12 h-12 md:w-14 md:h-14', text: 'text-xl', motto: 'HUMAN POTENTIAL' },
  lg: { img: 'w-16 h-16 md:w-20 md:h-20', text: 'text-2xl', motto: 'HUMAN POTENTIAL · FUTURE READY' },
  xl: { img: 'w-20 h-20 md:w-24 md:h-24', text: 'text-3xl sm:text-4xl', motto: 'HUMAN POTENTIAL · FUTURE READY' },
};

export const InfinityLogo3D: React.FC<InfinityLogo3DProps> = ({
  size = 'sm',
  showText = true,
  className = '',
}) => {
  const cfg = SIZE_MAP[size];

  return (
    <div
      style={{ perspective: '1000px' }}
      className={`group flex items-center gap-3 select-none relative z-10 ${className}`}
    >
      <div className="relative shrink-0 hover:-translate-y-0.5 hover:rotate-1 hover:brightness-125 transition-all duration-300">
        {/* Halo difuso y sutil de fondo */}
        <span
          aria-hidden="true"
          className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 rounded-full blur-xl opacity-40 mix-blend-color-dodge pointer-events-none animate-pulse motion-reduce:animate-none"
        />

        <img
          src="/infinity-logo-3d.jpeg"
          alt="Infinity Talent"
          style={{
            transform: 'translate3d(0,0,0)',
            backfaceVisibility: 'hidden',
          }}
          className={`relative ${cfg.img} object-contain mix-blend-screen [mask-image:radial-gradient(ellipse,black_55%,transparent_95%)] drop-shadow-[0_0_12px_rgba(34,211,238,0.35)] filter brightness-110 contrast-105`}
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline">
            <span
              className={`font-sans font-bold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] ${cfg.text}`}
            >
              Infinity
            </span>
            <span
              className={`font-serif italic font-medium bg-gradient-to-r from-cyan-300 via-teal-200 to-violet-400 bg-clip-text text-transparent ml-1.5 ${cfg.text}`}
            >
              Talent
            </span>
          </div>
          <span className="text-[8.5px] tracking-[0.22em] font-semibold text-slate-400/80 uppercase block mt-0.5">
            {cfg.motto}
          </span>
        </div>
      )}
    </div>
  );
};
