import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppRoute } from '../types/infinity';
import { BrandMark, Sphere3DEmblem } from '../components/BrandMark';
import { PublicFooter, PublicHeader } from '../components/PublicChrome';
import { AnimatedBrandIcon } from '../components/AnimatedBrandIcon';

interface BrandIdentityProps {
  onNavigate: (route: AppRoute) => void;
}

const MOTION_PILLARS = [
  '1. Rotación 3D',
  '2. Órbita esférica',
  '3. Flotación suave',
  '4. Partículas sutiles',
  '5. Cristal translúcido',
  '6. Brillo medido',
  '7. Revelado cinematográfico',
  '8. Microinteracciones',
  '9. Transiciones fluidas',
];

export const BrandIdentity: React.FC<BrandIdentityProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <PublicHeader
        currentRoute="brand"
        onNavigate={onNavigate}
        bannerText="Sistema de Identidad Visual · Infinity Talent by Novanty CR"
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8 anim-enter">
        <header className="border-b border-outline-subtle pb-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="self-start inline-flex items-center gap-1.5 text-sm font-medium text-link hover:underline mb-1 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a portada
          </button>
          <span className="inline-flex items-center gap-2 font-label text-xs font-medium text-primary">
            <AnimatedBrandIcon name="assess" size="xs" animated={false} />
            Sistema de identidad visual
          </span>
          <h1 className="font-headline text-2xl sm:text-[34px] sm:leading-[42px] font-bold tracking-[-0.5px] text-on-surface">
            Infinity Talent — Alternativas de isotipo y aplicaciones
          </h1>
          <p className="font-body text-base text-text-secondary max-w-[68ch]">
            Tres propuestas originales basadas en el símbolo de infinito integrado con dos nodos humanos sutiles, evaluadas por legibilidad óptica en tamaños pequeños (favicon 16 px, PWA 192/512 px) y uso monocromo.
          </p>
        </header>

        {/* 3 Alternativas */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="bg-surface-card border-2 border-primary rounded-xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 text-xs font-medium">
              <span className="text-primary">Alternativa A · Seleccionada</span>
              <span className="text-on-primary-container">Óptima</span>
            </div>
            <div className="bg-surface rounded-lg p-8 flex items-center justify-center">
              <BrandMark variant="light" width={96} height={56} animated />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-semibold text-on-surface">
                Nexo Infinito Dual
              </h2>
              <p className="font-body text-sm leading-6 text-text-secondary">
                Trazo continuo de grosor uniforme (6 px) con dos nodos centrados en cada lazo. Mantiene separación clara entre el trazo y los nodos incluso a 16×16 px y en monocromo.
              </p>
            </div>
          </article>

          <article className="bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col justify-between gap-4">
            <span className="text-xs font-medium text-text-secondary">Alternativa B</span>
            <div className="bg-surface rounded-lg p-8 flex items-center justify-center">
              <svg width="96" height="56" viewBox="0 0 96 56" fill="none" aria-label="Isotipo Lazo Abierto">
                <path
                  d="M26 16C17 16 10 21.5 10 28C10 34.5 17 40 26 40C35 40 42 33 48 28C54 23 61 16 70 16C79 16 86 21.5 86 28C86 34.5 79 40 70 40"
                  stroke="#0B172B"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="26" cy="16" r="4.5" fill="#0F766E" />
                <circle cx="70" cy="40" r="4.5" fill="#0F766E" />
              </svg>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-semibold text-on-surface">
                Lazo Abierto
              </h2>
              <p className="font-body text-sm leading-6 text-text-secondary">
                Curva abierta con nodos en extremos opuestos. Elegante en gran formato, pero los nodos sobre el trazo pierden contraste en iconos de 16 px.
              </p>
            </div>
          </article>

          <article className="bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col justify-between gap-4">
            <span className="text-xs font-medium text-text-secondary">Alternativa C</span>
            <div className="bg-surface rounded-lg p-8 flex items-center justify-center">
              <svg width="96" height="56" viewBox="0 0 96 56" fill="none" aria-label="Isotipo Doble Órbita">
                <rect x="12" y="14" width="32" height="28" rx="14" stroke="#0B172B" strokeWidth="5" />
                <rect x="52" y="14" width="32" height="28" rx="14" stroke="#0F766E" strokeWidth="5" />
                <circle cx="48" cy="21" r="3.5" fill="#0B172B" />
                <circle cx="48" cy="35" r="3.5" fill="#2DD4BF" />
              </svg>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-base font-semibold text-on-surface">
                Doble Órbita Modular
              </h2>
              <p className="font-body text-sm leading-6 text-text-secondary">
                Geometría de cápsulas independientes con puente central. Se percibe más técnica y menos fluida que la Alternativa A.
              </p>
            </div>
          </article>
        </section>

        {/* Variantes */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-card border border-outline-subtle rounded-xl p-6 flex flex-col gap-5">
            <h3 className="font-title text-base font-semibold text-on-surface">
              Variantes sobre fondo claro
            </h3>
            <div className="p-6 bg-surface rounded-lg flex items-center gap-4">
              <BrandMark variant="light" width={48} height={28} />
              <div className="flex flex-col">
                <span className="font-headline text-xl font-bold text-on-surface">
                  Infinity Talent
                </span>
                <span className="font-label text-xs text-text-secondary">
                  Human Potential Intelligence
                </span>
              </div>
            </div>
            <div className="p-6 bg-surface rounded-lg flex flex-col items-center gap-2 text-center">
              <BrandMark variant="mono" width={56} height={32} />
              <span className="font-headline text-base font-semibold text-on-surface">
                Infinity Talent · Monocromo
              </span>
            </div>
          </div>

          <div className="bg-night-navy text-on-night-navy rounded-xl p-6 flex flex-col gap-5">
            <h3 className="font-title text-base font-semibold text-on-night-navy">
              Fondo azul noche y PWA (192 / 512 px)
            </h3>
            <div className="p-6 bg-night-navy border border-white/15 rounded-lg flex items-center gap-4">
              <BrandMark variant="dark" width={48} height={28} />
              <div className="flex flex-col">
                <span className="font-headline text-xl font-bold text-on-night-navy">
                  Infinity Talent
                </span>
                <span className="font-label text-xs text-luminous-teal">
                  Human Potential Intelligence
                </span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center border border-luminous-teal/40">
                  <BrandMark variant="dark" width={40} height={24} />
                </div>
                <span className="font-code text-xs text-luminous-teal tabular-nums">PWA 192px</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-20 h-20 rounded-2xl bg-night-navy border border-luminous-teal flex items-center justify-center">
                  <BrandMark variant="dark" width={52} height={30} />
                </div>
                <span className="font-code text-xs text-luminous-teal tabular-nums">PWA 512px</span>
              </div>
            </div>
          </div>
        </section>

        {/* Isotipo 3D */}
        <section className="bg-night-navy text-on-night-navy rounded-2xl p-6 sm:p-8 border border-luminous-teal/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 flex flex-col items-center gap-3">
              <Sphere3DEmblem size="lg" animated />
              <span className="font-code text-xs text-luminous-teal">
                Respaldo estático accesible + movimiento reducido
              </span>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-xs font-medium text-luminous-teal">
                Refinamiento visual 3D · Novanty CR
              </span>
              <h2 className="font-headline text-2xl font-bold text-on-night-navy">
                Esfera Digital Infinita — Talento, conectividad e IA
              </h2>
              <p className="font-body text-sm sm:text-base leading-6 text-on-night-navy/85">
                Isotipo tridimensional en metal cepillado y cristal translúcido suspendido en una esfera digital con anillos orbitales y nodos luminosos turquesa (#2DD4BF) y azul tecnológico (#2563EB). Se reserva para bienvenida, onboarding, portada, inicio de sesión y generación de resultados; encabezados, PWA y PDF conservan el trazo plano simplificado.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-body text-xs sm:text-sm">
                {MOTION_PILLARS.map((item) => (
                  <div
                    key={item}
                    className="px-3 py-2 rounded-md bg-white/10 border border-luminous-teal/20"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-luminous-teal/20 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-label text-on-night-navy">
                  Infinity Talent by Novanty CR — Por Andrey Rodríguez
                </span>
                <span className="font-body text-luminous-teal">
                  Cero animaciones durante aplicación de pruebas
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
};
