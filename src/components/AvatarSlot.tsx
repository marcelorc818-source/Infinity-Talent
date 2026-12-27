import React, { useState } from 'react';

export type CategoryTone = 'teal' | 'blue' | 'amber' | 'violet' | 'sienna';

const TONE_BG: Record<CategoryTone, string> = {
  teal: 'from-[#CCFBF1] via-[#99F6E4]/60 to-[#0F766E]/20 text-[#0F766E]',
  blue: 'from-[#DBEAFE] via-[#BFDBFE]/60 to-[#2563EB]/20 text-[#2563EB]',
  amber: 'from-[#FEF3C7] via-[#FDE68A]/60 to-[#B45309]/20 text-[#B45309]',
  violet: 'from-[#EDE9FE] via-[#DDD6FE]/60 to-[#6D28D9]/20 text-[#6D28D9]',
  sienna: 'from-[#FBE1D1] via-[#F5CBB2]/60 to-[#5D2A1A]/20 text-[#5D2A1A]',
};

const MEDALLION_STYLE: Record<CategoryTone, string> = {
  teal: 'bg-gradient-to-br from-[#0F766E] to-[#115E59] text-white shadow-[0_10px_20px_-6px_rgba(15,118,110,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]',
  blue: 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_10px_20px_-6px_rgba(37,99,235,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]',
  amber: 'bg-gradient-to-br from-[#B45309] to-[#92400E] text-white shadow-[0_10px_20px_-6px_rgba(180,83,9,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]',
  violet: 'bg-gradient-to-br from-[#6D28D9] to-[#5B21B6] text-white shadow-[0_10px_20px_-6px_rgba(109,40,217,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]',
  sienna: 'bg-gradient-to-br from-[#5D2A1A] to-[#431C10] text-[#FBE1D1] shadow-[0_10px_20px_-6px_rgba(93,42,26,0.45),inset_0_1px_1px_rgba(255,255,255,0.35)]',
};

interface AvatarSlotProps {
  src: string;
  alt: string;
  tone?: CategoryTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AvatarSlot: React.FC<AvatarSlotProps> = ({
  src,
  alt,
  tone = 'teal',
  size = 'md',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  const sizeClass =
    size === 'sm'
      ? 'w-11 h-11'
      : size === 'lg'
        ? 'w-32 h-32 sm:w-36 sm:h-36'
        : 'w-14 h-14';

  return (
    <div
      className={`relative rounded-full overflow-hidden border border-white/80 shadow-[0_12px_24px_-8px_rgba(23,25,28,0.18)] bg-gradient-to-br ${TONE_BG[tone]} flex items-center justify-center shrink-0 ${sizeClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 64 64"
          aria-label={alt}
          className="w-3/4 h-3/4 opacity-85"
          fill="currentColor"
        >
          <circle cx="32" cy="22" r="11" />
          <path d="M12 56c0-11.046 8.954-18 20-18s20 6.954 20 18H12z" />
        </svg>
      )}
    </div>
  );
};

interface IconMedallionProps {
  children: React.ReactNode;
  tone?: CategoryTone;
  className?: string;
}

export const IconMedallion: React.FC<IconMedallionProps> = ({
  children,
  tone = 'teal',
  className = '',
}) => {
  return (
    <div
      className={`w-11 h-11 rounded-2xl border border-white/60 flex items-center justify-center shrink-0 animate-[floatSlow_4.5s_ease-in-out_infinite] hover:scale-110 transition-transform duration-300 motion-reduce:animate-none ${MEDALLION_STYLE[tone]} ${className}`}
    >
      {children}
    </div>
  );
};
