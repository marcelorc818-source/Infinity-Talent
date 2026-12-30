import React from 'react';
import { AnimatedBrandIcon, BrandIconName } from './AnimatedBrandIcon';
import heroTeamImg from '../assets/images/hero_latam_team_1797896594074.jpg';

interface SectionHeroCardProps {
  iconName: BrandIconName;
  iconBgClass: string;
  kicker: string;
  kickerClass?: string;
  titlePrefix: string;
  titleAccent: string;
  titleGradientClass: string;
  description: string;
  actionButton?: React.ReactNode;
}

export const SectionHeroCard: React.FC<SectionHeroCardProps> = ({
  iconName,
  iconBgClass,
  kicker,
  kickerClass = 'text-teal-300',
  titlePrefix,
  titleAccent,
  titleGradientClass,
  description,
  actionButton,
}) => {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#0c1222]/90 backdrop-blur-xl border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
      <img
        src={heroTeamImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070b14]/95 via-[#070b14]/85 to-[#070b14]/75"
      />

      <div className="relative z-10 flex items-start gap-4 max-w-3xl">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-t border-white/35 shadow-lg ${iconBgClass}`}
        >
          <AnimatedBrandIcon name={iconName} size="md" surface="dark" animated />
        </div>

        <div className="flex flex-col gap-1.5 min-w-0">
          <span className={`font-label text-xs sm:text-sm font-semibold ${kickerClass}`}>
            {kicker}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-white leading-tight">
            {titlePrefix}{' '}
            <em className={`text-gradient-flow ${titleGradientClass}`}>
              {titleAccent}
            </em>
          </h1>
          <p className="font-body text-sm text-slate-300 leading-6 max-w-2xl">
            {description}
          </p>
        </div>
      </div>

      {actionButton && (
        <div className="relative z-10 shrink-0 self-start lg:self-center">
          {actionButton}
        </div>
      )}
    </section>
  );
};
