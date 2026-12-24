import React, { useState } from 'react';
import { AppRoute } from '../types/infinity';
import { ONBOARDING_SLIDES } from '../data/infinityData';
import { BrandMark, Sphere3DEmblem } from '../components/BrandMark';

interface Onboarding3DProps {
  onNavigate: (route: AppRoute) => void;
}

export const Onboarding3D: React.FC<Onboarding3DProps> = ({ onNavigate }) => {
  const [idx, setIdx] = useState(0);
  const slide = ONBOARDING_SLIDES[idx];
  const isLast = idx === ONBOARDING_SLIDES.length - 1;

  return (
    <div className="min-h-screen bg-night-navy text-on-night-navy flex flex-col justify-between p-4 sm:p-6">
      <header className="max-w-xl w-full mx-auto flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-luminous-teal"
        >
          <BrandMark variant="dark" width={30} height={18} animated />
          <span className="font-headline text-sm font-semibold text-on-night-navy">
            Infinity Talent
          </span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="min-h-[44px] px-3 inline-flex items-center font-label text-sm font-medium text-luminous-teal hover:underline cursor-pointer"
        >
          Saltar
        </button>
      </header>

      <main className="flex-1 max-w-xl w-full mx-auto flex flex-col items-center justify-center gap-8 py-6">
        <div className="relative anim-reveal">
          <Sphere3DEmblem size="lg" animated />
        </div>

        <section
          aria-live="polite"
          className="w-full bg-white/5 border border-luminous-teal/30 rounded-2xl p-6 sm:p-8 flex flex-col gap-4 text-center"
        >
          <span className="font-label text-sm font-medium text-luminous-teal">
            {slide.eyebrow}
          </span>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-on-night-navy [text-wrap:balance]">
            {slide.title}
          </h1>
          <p className="font-body text-base leading-6 text-on-night-navy/85">
            {slide.desc}
          </p>

          <div
            className="flex items-center justify-center gap-2 pt-2"
            role="tablist"
            aria-label="Progreso de bienvenida"
          >
            {ONBOARDING_SLIDES.map((s, i) => (
              <button
                key={s.eyebrow}
                type="button"
                role="tab"
                aria-selected={i === idx}
                aria-label={`Paso ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === idx ? 'w-7 bg-luminous-teal' : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="max-w-xl w-full mx-auto flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((n) => Math.max(0, n - 1))}
            className="min-h-[48px] rounded-md border border-white/25 text-on-night-navy font-label text-sm font-medium disabled:opacity-40 hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          {isLast ? (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[48px] rounded-md bg-luminous-teal text-on-luminous-teal font-label text-[15px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Empezar
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIdx((n) => Math.min(ONBOARDING_SLIDES.length - 1, n + 1))}
              className="min-h-[48px] rounded-md bg-luminous-teal text-on-luminous-teal font-label text-[15px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Siguiente
            </button>
          )}
        </div>
        <p className="text-center font-body text-xs sm:text-sm text-on-night-navy/70">
          Infinity Talent by Novanty CR — Por Andrey Rodríguez · Costa Rica
        </p>
      </footer>
    </div>
  );
};
